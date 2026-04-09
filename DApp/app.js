// ChainTender - Main Application JavaScript - FIXED VERSION

// Global State
let provider;
let signer;
let contract;
let currentAccount;

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', async () => {
    setupEventListeners();
    checkWalletConnection();
});

// ============ Wallet Connection ============

async function checkWalletConnection() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            const accounts = await ethereum.request({ method: 'eth_accounts' });
            if (accounts.length > 0) {
                await connectWallet();
            }
        } catch (error) {
            console.error('Error checking wallet connection:', error);
        }
    }
}

async function connectWallet() {
    if (typeof window.ethereum === 'undefined') {
        showToast('Please install MetaMask to use this application', 'error');
        return;
    }

    try {
        // Request account access
        const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
        currentAccount = accounts[0];

        console.log('Account connected:', currentAccount);

        // Initialize provider and signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();

        // Initialize contract
        contract = new ethers.Contract(CONFIG.CONTRACT_ADDRESS, CONFIG.CONTRACT_ABI, signer);

        console.log('Contract initialized:', contract.address);

        // Update UI
        updateWalletUI(true);
        showToast('Wallet connected successfully', 'success');

        // IMPORTANT: Wait a moment before loading data
        setTimeout(async () => {
            try {
                await loadDashboardData();
                await loadAllTenders();
                await loadRegisteredUsers();
            } catch (error) {
                console.error('Error loading initial data:', error);
            }
        }, 500);

        // Listen for account changes
        ethereum.on('accountsChanged', handleAccountsChanged);
        ethereum.on('chainChanged', () => window.location.reload());

    } catch (error) {
        console.error('Error connecting wallet:', error);
        showToast('Failed to connect wallet', 'error');
    }
}

function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        updateWalletUI(false);
        showToast('Wallet disconnected', 'info');
        currentAccount = null;
    } else if (accounts[0] !== currentAccount) {
        currentAccount = accounts[0];
        updateWalletUI(true);
        showToast('Account switched', 'info');
        
        // Reload dashboard data with new account
        setTimeout(async () => {
            await loadDashboardData();
            await loadAllTenders();
        }, 300);
    }
}

function updateWalletUI(connected) {
    const walletStatus = document.getElementById('walletStatus');
    const statusText = walletStatus.querySelector('.status-text');
    const connectBtn = document.getElementById('connectWallet');

    if (connected) {
        walletStatus.classList.add('connected');
        statusText.textContent = `${currentAccount.substring(0, 6)}...${currentAccount.substring(38)}`;
        connectBtn.textContent = 'Connected';
        connectBtn.disabled = true;
    } else {
        walletStatus.classList.remove('connected');
        statusText.textContent = 'Not Connected';
        connectBtn.textContent = 'Connect Wallet';
        connectBtn.disabled = false;
    }
}

// ============ Event Listeners Setup ============

function setupEventListeners() {
    // Wallet connection
    document.getElementById('connectWallet').addEventListener('click', connectWallet);

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            switchSection(section);
        });
    });

    // Create Tender Form
    document.getElementById('createTenderForm').addEventListener('submit', handleCreateTender);

    // Register User Forms
    document.getElementById('registerUserForm').addEventListener('submit', handleRegisterUser);
    document.getElementById('registerMultipleForm').addEventListener('submit', handleRegisterMultiple);

    // Refresh Users Button
    document.getElementById('refreshUsers').addEventListener('click', loadRegisteredUsers);

    // Modal Close
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterTenders(btn.dataset.filter);
        });
    });
}

function switchSection(sectionName) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionName) {
            link.classList.add('active');
        }
    });

    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');
}

// ============ Dashboard Functions - FIXED ============

async function loadDashboardData() {
    console.log('=== Loading Dashboard ===');
    console.log('Contract exists:', !!contract);
    console.log('Current account:', currentAccount);
    
    if (!contract) {
        console.log('No contract, skipping dashboard load');
        return;
    }

    if (!currentAccount) {
        console.log('No current account, skipping dashboard load');
        return;
    }

    try {
        // Total Tenders
        console.log('1. Getting tender count...');
        const tenderCount = await contract.getTenderCount();
        const tenderCountNum = tenderCount.toNumber();
        console.log('   Tender count:', tenderCountNum);
        document.getElementById('totalTenders').textContent = tenderCountNum.toString();

        // Active Tenders
        console.log('2. Counting active tenders...');
        let activeCount = 0;
        const now = Math.floor(Date.now() / 1000);
        
        if (tenderCountNum > 0) {
            for (let i = 1; i <= tenderCountNum; i++) {
                try {
                    const tender = await contract.getTenderDetails(i);
                    const endTime = tender.endTime.toNumber();
                    if (tender.isActive && now < endTime && !tender.isAwarded) {
                        activeCount++;
                    }
                } catch (e) {
                    console.log('   Skipping tender', i);
                }
            }
        }
        console.log('   Active count:', activeCount);
        document.getElementById('activeTenders').textContent = activeCount.toString();

        // Registered Users
        console.log('3. Getting registered users...');
        const users = await contract.getRegisteredUsers();
        console.log('   Users count:', users.length);
        document.getElementById('registeredUsers').textContent = users.length.toString();

        // My Bids
        console.log('4. Counting my bids...');
        let bidCount = 0;
        if (tenderCountNum > 0) {
            for (let i = 1; i <= tenderCountNum; i++) {
                try {
                    const bid = await contract.getBid(i, currentAccount);
                    if (bid.exists) {
                        bidCount++;
                    }
                } catch (e) {
                    // Skip
                }
            }
        }
        console.log('   Bid count:', bidCount);
        document.getElementById('myBids').textContent = bidCount.toString();

        console.log('=== Dashboard Loaded Successfully! ===');

    } catch (error) {
        console.error('ERROR Loading Dashboard:', error);
        // Set safe defaults
        document.getElementById('totalTenders').textContent = '0';
        document.getElementById('activeTenders').textContent = '0';
        document.getElementById('registeredUsers').textContent = '0';
        document.getElementById('myBids').textContent = '0';
    }
}

async function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '<div class="empty-state"><p>No recent activity</p></div>';
}

// ============ Tender Functions ============

async function loadAllTenders() {
    if (!contract) return;

    try {
        const tenderCount = await contract.getTenderCount();
        const tendersGrid = document.getElementById('tendersGrid');

        if (tenderCount.eq(0)) {
            tendersGrid.innerHTML = `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2"/>
                    </svg>
                    <p>No tenders available yet</p>
                </div>
            `;
            return;
        }

        let tendersHTML = '';

        for (let i = 1; i <= tenderCount; i++) {
            const tender = await contract.getTenderDetails(i);
            const now = Math.floor(Date.now() / 1000);
            const endTime = tender.endTime.toNumber();
            const isActive = now < endTime && tender.isActive;
            const isEnded = now >= endTime;
            const isAwarded = tender.isAwarded;

            let status = 'active';
            let statusText = 'Active';
            if (isAwarded) {
                status = 'awarded';
                statusText = 'Awarded';
            } else if (isEnded) {
                status = 'ended';
                statusText = 'Ended';
            }

            const timeRemaining = isActive ? formatTimeRemaining(endTime - now) : 'Ended';

            tendersHTML += `
                <div class="tender-card" data-tender-id="${i}" data-status="${status}" onclick="openTenderModal(${i})">
                    <div class="tender-header">
                        <span class="tender-status ${status}">${statusText}</span>
                        <h3 class="tender-title">${tender.title}</h3>
                    </div>
                    <p class="tender-description">${tender.description}</p>
                    <div class="tender-meta">
                        <div class="meta-item">
                            <span class="meta-label">Time Remaining</span>
                            <span class="meta-value">${timeRemaining}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Votes</span>
                            <span class="meta-value">${tender.voteCount}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Tender ID</span>
                            <span class="meta-value">#${i}</span>
                        </div>
                    </div>
                </div>
            `;
        }

        tendersGrid.innerHTML = tendersHTML;

    } catch (error) {
        console.error('Error loading tenders:', error);
        showToast('Failed to load tenders', 'error');
    }
}

function filterTenders(filter) {
    const tenderCards = document.querySelectorAll('.tender-card');

    tenderCards.forEach(card => {
        const status = card.dataset.status;

        if (filter === 'all') {
            card.style.display = 'block';
        } else if (status === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

async function handleCreateTender(e) {
    e.preventDefault();

    if (!contract) {
        showToast('Please connect your wallet first', 'error');
        return;
    }

    const title = document.getElementById('tenderTitle').value;
    const description = document.getElementById('tenderDescription').value;
    const duration = document.getElementById('tenderDuration').value;

    try {
        showToast('Creating tender...', 'info');
        const tx = await contract.createTender(title, description, duration);
        await tx.wait();

        showToast('Tender created successfully!', 'success');
        document.getElementById('createTenderForm').reset();

        // Reload data
        await loadDashboardData();
        await loadAllTenders();

    } catch (error) {
        console.error('Error creating tender:', error);
        if (error.message.includes('User is not registered')) {
            showToast('You must be a registered user to create tenders', 'error');
        } else {
            showToast('Failed to create tender', 'error');
        }
    }
}

// ============ Tender Modal ============

async function openTenderModal(tenderId) {
    if (!contract) return;

    try {
        const modal = document.getElementById('tenderModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        // Get tender details
        const tender = await contract.getTenderDetails(tenderId);
        const bidders = await contract.getTenderBidders(tenderId);
        const allBids = await contract.getAllBids(tenderId);

        const now = Math.floor(Date.now() / 1000);
        const endTime = tender.endTime.toNumber();
        const isActive = now < endTime && tender.isActive;
        const isEnded = now >= endTime;
        const hasVoted = await contract.hasVoted(tenderId, currentAccount);
        const userBid = await contract.getBid(tenderId, currentAccount);

        modalTitle.textContent = tender.title;

        let modalContent = `
            <div class="tender-info">
                <p><strong>Description:</strong> ${tender.description}</p>
                <p><strong>Creator:</strong> ${tender.creator}</p>
                <p><strong>Start Time:</strong> ${new Date(tender.startTime.toNumber() * 1000).toLocaleString()}</p>
                <p><strong>End Time:</strong> ${new Date(endTime * 1000).toLocaleString()}</p>
                <p><strong>Votes:</strong> ${tender.voteCount}</p>
                <p><strong>Status:</strong> ${tender.isAwarded ? 'Awarded' : isActive ? 'Active' : 'Ended'}</p>
            </div>
        `;

        // Show winner if awarded
        if (tender.isAwarded) {
            modalContent += `
                <div class="winner-section" style="background: rgba(16, 185, 129, 0.1); padding: 1rem; border-radius: 0.5rem; margin: 1rem 0; border-left: 4px solid var(--success);">
                    <h3 style="color: var(--success); margin-bottom: 0.5rem;">🏆 Winner</h3>
                    <p><strong>Address:</strong> ${tender.winner}</p>
                    <p><strong>Winning Bid:</strong> ${tender.winningBid.toString()}</p>
                </div>
            `;
        }

        // Show bid form if active
        if (isActive && tender.creator.toLowerCase() !== currentAccount.toLowerCase()) {
            const currentBidAmount = userBid.exists ? userBid.amount.toString() : '';
            const buttonText = userBid.exists ? 'Revise Bid' : 'Place Bid';

            modalContent += `
                <div class="bid-form">
                    <h3>Place Your Bid</h3>
                    ${userBid.exists ? `<p style="color: var(--warning);">You have an existing bid of ${currentBidAmount}</p>` : ''}
                    <form id="placeBidForm">
                        <div class="form-group">
                            <label for="bidAmount">Bid Amount</label>
                            <input type="number" id="bidAmount" class="form-input" placeholder="Enter your bid" value="${currentBidAmount}" required>
                        </div>
                        <button type="submit" class="btn btn-primary">${buttonText}</button>
                    </form>
                </div>
            `;
        }

        // Show vote button if active
        if (isActive && !hasVoted) {
            modalContent += `
                <div style="margin-top: 1rem;">
                    <button class="btn btn-secondary" onclick="voteOnTender(${tenderId})">Vote on this Tender</button>
                </div>
            `;
        } else if (hasVoted) {
            modalContent += `<p style="color: var(--success); margin-top: 1rem;">✓ You have voted on this tender</p>`;
        }

        // Show award button if ended and user is creator
        if (isEnded && !tender.isAwarded && tender.creator.toLowerCase() === currentAccount.toLowerCase() && bidders.length > 0) {
            modalContent += `
                <div style="margin-top: 1rem;">
                    <button class="btn btn-success" onclick="awardTender(${tenderId})">Award Tender to Highest Bidder</button>
                </div>
            `;
        }

        // Show all bids
        if (bidders.length > 0) {
            modalContent += `
                <div class="bids-list">
                    <h3>All Bids (${bidders.length})</h3>
            `;

            for (let i = 0; i < allBids.bidders.length; i++) {
                const bidder = allBids.bidders[i];
                const amount = allBids.amounts[i].toString();
                const timestamp = new Date(allBids.timestamps[i].toNumber() * 1000).toLocaleString();
                const isWinner = tender.isAwarded && bidder.toLowerCase() === tender.winner.toLowerCase();

                modalContent += `
                    <div class="bid-item ${isWinner ? 'bid-winner' : ''}">
                        <div>
                            <strong>${bidder.toLowerCase() === currentAccount.toLowerCase() ? 'You' : bidder.substring(0, 10) + '...'}</strong>
                            ${isWinner ? '🏆' : ''}
                            <br>
                            <small>${timestamp}</small>
                        </div>
                        <div>
                            <strong>${amount}</strong>
                        </div>
                    </div>
                `;
            }

            modalContent += '</div>';
        }

        modalBody.innerHTML = modalContent;

        // Add event listener to bid form
        const bidForm = document.getElementById('placeBidForm');
        if (bidForm) {
            bidForm.addEventListener('submit', (e) => handlePlaceBid(e, tenderId));
        }

        modal.classList.add('active');

    } catch (error) {
        console.error('Error opening tender modal:', error);
        showToast('Failed to load tender details', 'error');
    }
}

function closeModal() {
    document.getElementById('tenderModal').classList.remove('active');
}

async function handlePlaceBid(e, tenderId) {
    e.preventDefault();

    const amount = document.getElementById('bidAmount').value;

    try {
        showToast('Placing bid...', 'info');
        const tx = await contract.placeBid(tenderId, amount);
        await tx.wait();

        showToast('Bid placed successfully!', 'success');
        closeModal();
        await loadAllTenders();
        await loadDashboardData();

    } catch (error) {
        console.error('Error placing bid:', error);
        showToast('Failed to place bid', 'error');
    }
}

async function voteOnTender(tenderId) {
    try {
        showToast('Casting vote...', 'info');
        const tx = await contract.voteOnTender(tenderId);
        await tx.wait();

        showToast('Vote cast successfully!', 'success');
        closeModal();
        await loadAllTenders();
        await loadDashboardData();

    } catch (error) {
        console.error('Error voting:', error);
        showToast('Failed to cast vote', 'error');
    }
}

async function awardTender(tenderId) {
    try {
        showToast('Awarding tender...', 'info');
        const tx = await contract.awardTender(tenderId);
        await tx.wait();

        showToast('Tender awarded successfully!', 'success');
        closeModal();
        await loadAllTenders();
        await loadDashboardData();

    } catch (error) {
        console.error('Error awarding tender:', error);
        showToast('Failed to award tender', 'error');
    }
}

// ============ Admin Functions ============

async function handleRegisterUser(e) {
    e.preventDefault();

    if (!contract) {
        showToast('Please connect your wallet first', 'error');
        return;
    }

    const address = document.getElementById('userAddress').value;

    if (!ethers.utils.isAddress(address)) {
        showToast('Invalid Ethereum address', 'error');
        return;
    }

    try {
        showToast('Registering user...', 'info');
        const tx = await contract.registerUser(address);
        await tx.wait();

        showToast('User registered successfully!', 'success');
        document.getElementById('registerUserForm').reset();
        await loadRegisteredUsers();
        await loadDashboardData();

    } catch (error) {
        console.error('Error registering user:', error);
        if (error.message.includes('Only owner')) {
            showToast('Only the contract owner can register users', 'error');
        } else {
            showToast('Failed to register user', 'error');
        }
    }
}

async function handleRegisterMultiple(e) {
    e.preventDefault();

    if (!contract) {
        showToast('Please connect your wallet first', 'error');
        return;
    }

    const addressesText = document.getElementById('multipleAddresses').value;
    const addresses = addressesText.split('\n').map(addr => addr.trim()).filter(addr => addr);

    // Validate all addresses
    for (const addr of addresses) {
        if (!ethers.utils.isAddress(addr)) {
            showToast(`Invalid address: ${addr}`, 'error');
            return;
        }
    }

    try {
        showToast('Registering users...', 'info');
        const tx = await contract.registerMultipleUsers(addresses);
        await tx.wait();

        showToast(`${addresses.length} users registered successfully!`, 'success');
        document.getElementById('registerMultipleForm').reset();
        await loadRegisteredUsers();
        await loadDashboardData();

    } catch (error) {
        console.error('Error registering users:', error);
        if (error.message.includes('Only owner')) {
            showToast('Only the contract owner can register users', 'error');
        } else {
            showToast('Failed to register users', 'error');
        }
    }
}

async function loadRegisteredUsers() {
    if (!contract) return;

    try {
        const users = await contract.getRegisteredUsers();
        const usersList = document.getElementById('usersList');

        if (users.length === 0) {
            usersList.innerHTML = '<div class="empty-state"><p>No users registered</p></div>';
            return;
        }

        let usersHTML = '';
        const ownerAddress = await contract.owner();
        
        for (const user of users) {
            const isOwner = user.toLowerCase() === ownerAddress.toLowerCase();
            usersHTML += `
                <div class="user-item">
                    <div class="user-avatar">${user.substring(2, 4).toUpperCase()}</div>
                    <div style="flex: 1;">
                        <div class="user-address">${user}</div>
                        ${isOwner ? '<small style="color: var(--primary);">Contract Owner</small>' : ''}
                    </div>
                </div>
            `;
        }

        usersList.innerHTML = usersHTML;

    } catch (error) {
        console.error('Error loading users:', error);
    }
}

// ============ Utility Functions ============

function formatTimeRemaining(seconds) {
    if (seconds <= 0) return 'Ended';

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Make functions globally accessible
window.openTenderModal = openTenderModal;
window.closeModal = closeModal;
window.voteOnTender = voteOnTender;
window.awardTender = awardTender;
