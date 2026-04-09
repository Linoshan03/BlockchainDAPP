// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;


 
contract TenderContract {
    
    
    address public owner;
    uint256 public tenderCount;
    
    mapping(address => bool) public registeredUsers;
    address[] public registeredUsersList;
    
    
    struct Bid {
        address bidder;
        uint256 amount;
        uint256 timestamp;
        bool exists;
    }
    
    struct Tender {
        uint256 tenderId;
        address creator;
        string title;
        string description;
        uint256 startTime;
        uint256 endTime;
        bool isActive;
        bool isAwarded;
        address winner;
        uint256 winningBid;
        uint256 totalVotes;
        mapping(address => Bid) bids;
        address[] bidders;
        mapping(address => bool) hasVoted;
        uint256 voteCount;
    }
    
    // Mapping from tender ID to Tender
    mapping(uint256 => Tender) public tenders;
    
    // ============ Events ============
    
    event UserRegistered(address indexed user, uint256 timestamp);
    event TenderCreated(uint256 indexed tenderId, address indexed creator, string title, uint256 endTime);
    event BidPlaced(uint256 indexed tenderId, address indexed bidder, uint256 amount);
    event BidRevised(uint256 indexed tenderId, address indexed bidder, uint256 oldAmount, uint256 newAmount);
    event VoteCast(uint256 indexed tenderId, address indexed voter);
    event TenderAwarded(uint256 indexed tenderId, address indexed winner, uint256 amount);
    
    // ============ Modifiers ============
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyRegistered() {
        require(registeredUsers[msg.sender], "User is not registered");
        _;
    }
    
    modifier tenderExists(uint256 _tenderId) {
        require(_tenderId > 0 && _tenderId <= tenderCount, "Tender does not exist");
        _;
    }
    
    modifier tenderActive(uint256 _tenderId) {
        require(tenders[_tenderId].isActive, "Tender is not active");
        require(block.timestamp < tenders[_tenderId].endTime, "Tender bidding time has ended");
        _;
    }
    
    modifier tenderEnded(uint256 _tenderId) {
        require(block.timestamp >= tenders[_tenderId].endTime, "Tender bidding time has not ended yet");
        _;
    }
    
    // ============ Constructor ============
    
    constructor() {
        owner = msg.sender;
        registeredUsers[owner] = true;
        registeredUsersList.push(owner);
        tenderCount = 0;
    }
    
    // ============ User Management Functions ============
    
    /**
     * @dev Register a new user (only owner can register users)
     * @param _user Address of the user to register
     */
    function registerUser(address _user) external onlyOwner {
        require(_user != address(0), "Invalid address");
        require(!registeredUsers[_user], "User already registered");
        
        registeredUsers[_user] = true;
        registeredUsersList.push(_user);
        
        emit UserRegistered(_user, block.timestamp);
    }
    
    /**
     * @dev Batch register multiple users
     * @param _users Array of user addresses to register
     */
    function registerMultipleUsers(address[] memory _users) external onlyOwner {
        for (uint256 i = 0; i < _users.length; i++) {
            if (_users[i] != address(0) && !registeredUsers[_users[i]]) {
                registeredUsers[_users[i]] = true;
                registeredUsersList.push(_users[i]);
                emit UserRegistered(_users[i], block.timestamp);
            }
        }
    }
    
    /**
     * @dev Get all registered users
     * @return Array of registered user addresses
     */
    function getRegisteredUsers() external view returns (address[] memory) {
        return registeredUsersList;
    }
    
    /**
     * @dev Check if an address is registered
     * @param _user Address to check
     * @return Boolean indicating registration status
     */
    function isUserRegistered(address _user) external view returns (bool) {
        return registeredUsers[_user];
    }
    
    // ============ Tender Management Functions ============
    
    /**
     * @dev Create a new tender
     * @param _title Title of the tender
     * @param _description Description of the tender requirements
     * @param _durationInHours Duration of the tender in hours
     */
    function createTender(
        string memory _title,
        string memory _description,
        uint256 _durationInHours
    ) external onlyRegistered {
        require(_durationInHours > 0, "Duration must be greater than 0");
        require(bytes(_title).length > 0, "Title cannot be empty");
        
        tenderCount++;
        uint256 newTenderId = tenderCount;
        
        Tender storage newTender = tenders[newTenderId];
        newTender.tenderId = newTenderId;
        newTender.creator = msg.sender;
        newTender.title = _title;
        newTender.description = _description;
        newTender.startTime = block.timestamp;
        newTender.endTime = block.timestamp + (_durationInHours * 1 hours);
        newTender.isActive = true;
        newTender.isAwarded = false;
        newTender.totalVotes = 0;
        newTender.voteCount = 0;
        
        emit TenderCreated(newTenderId, msg.sender, _title, newTender.endTime);
    }
    
    
    function getTenderDetails(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (
            uint256 tenderId,
            address creator,
            string memory title,
            string memory description,
            uint256 startTime,
            uint256 endTime,
            bool isActive,
            bool isAwarded,
            address winner,
            uint256 winningBid,
            uint256 voteCount
        ) 
    {
        Tender storage tender = tenders[_tenderId];
        return (
            tender.tenderId,
            tender.creator,
            tender.title,
            tender.description,
            tender.startTime,
            tender.endTime,
            tender.isActive,
            tender.isAwarded,
            tender.winner,
            tender.winningBid,
            tender.voteCount
        );
    }
    
    // ============ Bidding Functions ============
    
    /**
     * @dev Place a bid on a tender
     * @param _tenderId ID of the tender to bid on
     * @param _amount Bid amount
     */
    function placeBid(uint256 _tenderId, uint256 _amount) 
        external 
        onlyRegistered 
        tenderExists(_tenderId) 
        tenderActive(_tenderId) 
    {
        require(_amount > 0, "Bid amount must be greater than 0");
        require(msg.sender != tenders[_tenderId].creator, "Tender creator cannot bid on their own tender");
        
        Tender storage tender = tenders[_tenderId];
        
        // Check if user already has a bid
        if (tender.bids[msg.sender].exists) {
            // Revise existing bid
            uint256 oldAmount = tender.bids[msg.sender].amount;
            tender.bids[msg.sender].amount = _amount;
            tender.bids[msg.sender].timestamp = block.timestamp;
            
            emit BidRevised(_tenderId, msg.sender, oldAmount, _amount);
        } else {
            // Place new bid
            tender.bids[msg.sender] = Bid({
                bidder: msg.sender,
                amount: _amount,
                timestamp: block.timestamp,
                exists: true
            });
            tender.bidders.push(msg.sender);
            
            emit BidPlaced(_tenderId, msg.sender, _amount);
        }
    }
    
  
    function getBid(uint256 _tenderId, address _bidder) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (
            address bidder,
            uint256 amount,
            uint256 timestamp,
            bool exists
        ) 
    {
        Bid storage bid = tenders[_tenderId].bids[_bidder];
        return (bid.bidder, bid.amount, bid.timestamp, bid.exists);
    }
    
    /**
     * @dev Get all bidders for a tender
     * @param _tenderId ID of the tender
     * @return Array of bidder addresses
     */
    function getTenderBidders(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (address[] memory) 
    {
        return tenders[_tenderId].bidders;
    }
    

    function getAllBids(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (
            address[] memory bidders,
            uint256[] memory amounts,
            uint256[] memory timestamps
        ) 
    {
        Tender storage tender = tenders[_tenderId];
        uint256 bidderCount = tender.bidders.length;
        
        bidders = new address[](bidderCount);
        amounts = new uint256[](bidderCount);
        timestamps = new uint256[](bidderCount);
        
        for (uint256 i = 0; i < bidderCount; i++) {
            address bidder = tender.bidders[i];
            Bid storage bid = tender.bids[bidder];
            bidders[i] = bidder;
            amounts[i] = bid.amount;
            timestamps[i] = bid.timestamp;
        }
        
        return (bidders, amounts, timestamps);
    }
    
    // ============ Voting Functions ============
    
    /**
     * @dev Vote on a tender (campaign)
     * @param _tenderId ID of the tender to vote on
     */
    function voteOnTender(uint256 _tenderId) 
        external 
        onlyRegistered 
        tenderExists(_tenderId) 
        tenderActive(_tenderId) 
    {
        Tender storage tender = tenders[_tenderId];
        require(!tender.hasVoted[msg.sender], "You have already voted on this tender");
        
        tender.hasVoted[msg.sender] = true;
        tender.voteCount++;
        tender.totalVotes++;
        
        emit VoteCast(_tenderId, msg.sender);
    }
    
    /**
     * @dev Check if an address has voted on a tender
     * @param _tenderId ID of the tender
     * @param _voter Address to check
     * @return Boolean indicating if the address has voted
     */
    function hasVoted(uint256 _tenderId, address _voter) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (bool) 
    {
        return tenders[_tenderId].hasVoted[_voter];
    }
    
    /**
     * @dev Get vote count for a tender
     * @param _tenderId ID of the tender
     * @return Number of votes
     */
    function getVoteCount(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (uint256) 
    {
        return tenders[_tenderId].voteCount;
    }
    
    // ============ Tender Award Functions ============
    
    /**
     * @dev Award the tender to the highest bidder
     * @param _tenderId ID of the tender to award
     */
    function awardTender(uint256 _tenderId) 
        external 
        tenderExists(_tenderId) 
        tenderEnded(_tenderId) 
    {
        Tender storage tender = tenders[_tenderId];
        require(tender.isActive, "Tender is not active");
        require(!tender.isAwarded, "Tender has already been awarded");
        require(tender.bidders.length > 0, "No bids placed on this tender");
        require(
            msg.sender == tender.creator || msg.sender == owner,
            "Only tender creator or contract owner can award the tender"
        );
        
        // Find the highest bidder
        address highestBidder;
        uint256 highestBid = 0;
        
        for (uint256 i = 0; i < tender.bidders.length; i++) {
            address bidder = tender.bidders[i];
            uint256 bidAmount = tender.bids[bidder].amount;
            
            if (bidAmount > highestBid) {
                highestBid = bidAmount;
                highestBidder = bidder;
            }
        }
        
        // Award the tender
        tender.winner = highestBidder;
        tender.winningBid = highestBid;
        tender.isAwarded = true;
        tender.isActive = false;
        
        emit TenderAwarded(_tenderId, highestBidder, highestBid);
    }
    
    /**
     * @dev Get winner details for an awarded tender
     * @param _tenderId ID of the tender
     * @return winner address and winning bid amount
     */
    function getWinner(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (address winner, uint256 winningBid) 
    {
        require(tenders[_tenderId].isAwarded, "Tender has not been awarded yet");
        return (tenders[_tenderId].winner, tenders[_tenderId].winningBid);
    }
    
    // ============ Utility Functions ============
    
    /**
     * @dev Get all active tenders
     * @return Array of active tender IDs
     */
    function getActiveTenders() external view returns (uint256[] memory) {
        uint256 activeCount = 0;
        
        // Count active tenders
        for (uint256 i = 1; i <= tenderCount; i++) {
            if (tenders[i].isActive && block.timestamp < tenders[i].endTime) {
                activeCount++;
            }
        }
        
        // Populate array
        uint256[] memory activeTenders = new uint256[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 1; i <= tenderCount; i++) {
            if (tenders[i].isActive && block.timestamp < tenders[i].endTime) {
                activeTenders[index] = i;
                index++;
            }
        }
        
        return activeTenders;
    }
    
    /**
     * @dev Get total number of tenders
     * @return Total tender count
     */
    function getTenderCount() external view returns (uint256) {
        return tenderCount;
    }
    
    /**
     * @dev Check if tender bidding time has ended
     * @param _tenderId ID of the tender
     * @return Boolean indicating if bidding time has ended
     */
    function hasTenderEnded(uint256 _tenderId) 
        external 
        view 
        tenderExists(_tenderId) 
        returns (bool) 
    {
        return block.timestamp >= tenders[_tenderId].endTime;
    }
}
