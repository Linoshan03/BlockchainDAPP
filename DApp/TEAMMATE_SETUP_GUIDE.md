# ChainTender - Complete Setup Guide for Testing

## 📋 Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Step 1: Install MetaMask](#step-1-install-metamask)
4. [Step 2: Setup Sepolia Network](#step-2-setup-sepolia-network)
5. [Step 3: Get Test ETH](#step-3-get-test-eth)
6. [Step 4: Download & Setup Files](#step-4-download--setup-files)
7. [Step 5: Run the Application](#step-5-run-the-application)
8. [Step 6: Get Registered](#step-6-get-registered)
9. [Step 7: Testing Features](#step-7-testing-features)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

**ChainTender** is a decentralized tender management system built on Ethereum blockchain.

**What you'll be testing:**
- Creating tenders
- Placing bids
- Voting on tenders
- Awarding contracts to highest bidders

**Technology Stack:**
- Smart Contract: Solidity (deployed on Sepolia testnet)
- Frontend: HTML, CSS, JavaScript
- Blockchain: Ethereum (Sepolia Testnet)
- Wallet: MetaMask

**Time Required:** 15-20 minutes for complete setup

---

## ✅ Prerequisites

Before starting, make sure you have:

- [ ] **Computer:** Windows, Mac, or Linux
- [ ] **Browser:** Chrome, Firefox, or Edge (Chrome recommended)
- [ ] **Internet Connection:** Stable connection required
- [ ] **Python:** For running local server
  - Check if installed: Open terminal/command prompt, type `python --version`
  - If not installed: Download from https://www.python.org/downloads/

---

## 🦊 Step 1: Install MetaMask

MetaMask is a cryptocurrency wallet that runs as a browser extension.

### Installation Steps:

#### 1.1 Download MetaMask

**For Chrome/Edge:**
1. Go to: https://metamask.io/download/
2. Click "Install MetaMask for Chrome"
3. Click "Add to Chrome"
4. Click "Add extension"

**For Firefox:**
1. Go to: https://metamask.io/download/
2. Click "Install MetaMask for Firefox"
3. Click "Add to Firefox"
4. Click "Add"

#### 1.2 Setup MetaMask Wallet

1. **Click the MetaMask fox icon** in your browser toolbar
2. **Click "Get Started"**
3. **Click "Create a Wallet"**
4. **Agree to terms**
5. **Create a strong password**
6. **Watch the secret recovery phrase video** (important!)
7. **Write down your 12-word Secret Recovery Phrase**
   - ⚠️ **CRITICAL:** Store this safely offline
   - ⚠️ Never share it with anyone
   - ⚠️ You'll need it to recover your wallet
8. **Confirm your phrase** by selecting words in order
9. **Click "All Done"**

✅ **MetaMask is now installed!**

---

## 🌐 Step 2: Setup Sepolia Network

Our contract is deployed on Sepolia testnet (Ethereum's test blockchain).

### 2.1 Add Sepolia Network to MetaMask

#### Method 1: Automatic (Easiest)

1. **Go to:** https://chainlist.org/
2. **Search:** "Sepolia"
3. **Find:** "Sepolia" (Chain ID: 11155111)
4. **Click "Connect Wallet"**
5. **Approve MetaMask connection**
6. **Click "Add to MetaMask"**
7. **Click "Approve"**
8. **Click "Switch network"**

✅ **Sepolia network added!**

#### Method 2: Manual

1. **Open MetaMask**
2. **Click network dropdown** (top-left, probably says "Ethereum Mainnet")
3. **Click "Add network"**
4. **Click "Add a network manually"**
5. **Enter these details EXACTLY:**

```
Network Name: Sepolia Test Network
New RPC URL: https://rpc.sepolia.org
Chain ID: 11155111
Currency Symbol: ETH
Block Explorer URL: https://sepolia.etherscan.io
```

6. **Click "Save"**
7. **Switch to Sepolia** from network dropdown

✅ **Sepolia network configured!**

### 2.2 Verify Setup

**Check that:**
- MetaMask network dropdown shows "Sepolia Test Network"
- Your balance shows "0 ETH" (this is normal)

---

## 💰 Step 3: Get Test ETH

You need test ETH to interact with the blockchain (for gas fees).

### 3.1 Copy Your MetaMask Address

1. **Open MetaMask**
2. **Click on your account name** (e.g., "Account 1")
3. **Address is automatically copied!**
4. **Or click the copy icon** under your account name

Your address looks like: `0x1234567890abcdef...`

### 3.2 Get Free Test ETH from Faucet

#### Option 1: Alchemy Faucet (Recommended)

1. **Go to:** https://www.alchemy.com/faucets/ethereum-sepolia
2. **Sign up** (free, takes 30 seconds)
   - Use Google sign-in (easiest)
3. **Paste your MetaMask address**
4. **Click "Send Me ETH"**
5. **Wait 1-2 minutes**
6. **Check MetaMask** - should show ~0.5 SepoliaETH

#### Option 2: Alternative Faucets

If first doesn't work, try these:

**PoW Faucet:**
- https://sepolia-faucet.pk910.de/
- Mining-based (leave tab open 5-10 minutes)

**QuickNode Faucet:**
- https://faucet.quicknode.com/ethereum/sepolia
- Quick signup required

### 3.3 Verify You Have ETH

**Open MetaMask and check:**
- Balance shows: ~0.5 SepoliaETH or more
- If balance is 0, wait another minute and refresh

✅ **You have test ETH!**

---

## 📦 Step 4: Download & Setup Files

### 4.1 Download from Google Drive

1. **Click the Google Drive link** I sent you
2. **You'll see a folder called "ChainTender System"**
3. **Click the folder to open it**
4. **You'll see these files:**
   ```
   - index.html
   - styles.css
   - app.js
   - config.js
   - TenderContract.sol
   - README.md
   - SETUP_GUIDE.md (this file)
   ```

5. **Download all files:**
   - **Method A:** Click the download button (⬇️) at top
   - **Method B:** Right-click folder → Download

6. **Extract the ZIP file:**
   - Windows: Right-click → "Extract All"
   - Mac: Double-click the ZIP file

### 4.2 Organize Files

**Create a folder on your Desktop:**
1. Name it: `ChainTender`
2. Move all extracted files into this folder

**Your folder should contain:**
```
ChainTender/
├── index.html       ← Frontend page
├── styles.css       ← Styling
├── app.js          ← Application logic
├── config.js       ← Contract configuration
├── TenderContract.sol  ← Smart contract source
└── SETUP_GUIDE.md  ← This guide
```

✅ **Files organized!**

---

## 🚀 Step 5: Run the Application

### 5.1 Check Python Installation

**Windows:**
1. Press `Windows Key`
2. Type `cmd`
3. Press `Enter`
4. Type: `python --version`
5. Should show: `Python 3.x.x`

**Mac/Linux:**
1. Press `Cmd + Space`
2. Type `terminal`
3. Press `Enter`
4. Type: `python3 --version`
5. Should show: `Python 3.x.x`

**If Python not installed:**
- Download from: https://python.org/downloads/
- During installation, CHECK "Add Python to PATH"
- Restart computer
- Try again

### 5.2 Start Local Server

#### Windows:

1. **Open Command Prompt:**
   - Press `Windows Key`
   - Type `cmd`
   - Press `Enter`

2. **Navigate to your folder:**
   ```cmd
   cd Desktop\ChainTender
   ```

3. **Start server:**
   ```cmd
   python -m http.server 8000
   ```

4. **You should see:**
   ```
   Serving HTTP on :: port 8000 ...
   ```

✅ **Server running!**

#### Mac/Linux:

1. **Open Terminal:**
   - Press `Cmd + Space`
   - Type `terminal`
   - Press `Enter`

2. **Navigate to your folder:**
   ```bash
   cd ~/Desktop/ChainTender
   ```

3. **Start server:**
   ```bash
   python3 -m http.server 8000
   ```

4. **You should see:**
   ```
   Serving HTTP on :: port 8000 ...
   ```

✅ **Server running!**

### 5.3 Open the Application

1. **Open your browser** (Chrome recommended)
2. **Go to:** `http://localhost:8000`
3. **ChainTender application loads!**

**You should see:**
- Clean dark interface
- "ChainTender" logo at top
- "Connect Wallet" button in top-right
- Navigation menu: Dashboard, All Tenders, Create Tender, Admin

✅ **Application running!**

---

## 👤 Step 6: Get Registered

**IMPORTANT:** You need to be registered by the contract owner (me) before you can use the system.

### 6.1 Get Your MetaMask Address

1. **Make sure MetaMask is on Sepolia network**
2. **Click MetaMask extension**
3. **Click on your account name**
4. **Address is copied automatically**

### 6.2 Send Me Your Address

**Send to me via:**
- WhatsApp
- Email
- Telegram
- SMS

**Message format:**
```
Hey, my MetaMask address for ChainTender testing:
0x1234567890abcdef... (your full address)
```

### 6.3 Wait for Registration

I'll register your address using the Admin panel. This takes about 1 minute.

**I'll notify you when done!**

### 6.4 Connect Your Wallet

1. **On the ChainTender page, click "Connect Wallet"**
2. **MetaMask popup appears**
3. **Click "Next"**
4. **Click "Connect"**
5. **Success!**
   - Green indicator appears
   - Shows your shortened address: `0x1234...abcd`
   - Button changes to "Connected"

✅ **Wallet connected!**

---

## 🧪 Step 7: Testing Features

Now you can test all features of the system!

### 7.1 View Dashboard

1. **Click "Dashboard" in navigation**

**You should see:**
- Total Tenders: (number)
- Active Tenders: (number)
- My Bids: 0 (initially)
- Registered Users: (number including you)

### 7.2 Create a Tender

**Test the tender creation feature:**

1. **Click "Create Tender" in navigation**

2. **Fill in the form:**
   ```
   Title: Website Development Project
   
   Description: Build a responsive e-commerce website with React frontend, Node.js backend, and MongoDB database. Must include admin dashboard.
   
   Duration (hours): 1
   ```
   (Use 1 hour for quick testing, or 24-72 for realistic demo)

3. **Click "Create Tender" button**

4. **MetaMask popup appears:**
   - Shows transaction details
   - Gas fee: ~$0.10 (test ETH)
   - **VERIFY:** Network shows "Sepolia" ✓
   - Click "Confirm"

5. **Wait 10-30 seconds**

6. **Success notification appears!**

7. **Verify:**
   - Click "All Tenders"
   - Your tender appears with green "Active" badge

✅ **Tender created successfully!**

### 7.3 View All Tenders

1. **Click "All Tenders" in navigation**

**You should see:**
- Grid of tender cards
- Each shows: Title, Description, Time Remaining, Votes
- Filter buttons: All, Active, Ended, Awarded

2. **Click on any tender card**
   - Modal opens with full details
   - Shows all information

### 7.4 Place a Bid

**Test the bidding feature:**

1. **Go to "All Tenders"**

2. **Click on a tender** (not created by you)
   - Modal opens

3. **Scroll to "Place Your Bid" section**

4. **Enter bid amount:** `50000`

5. **Click "Place Bid"**

6. **Confirm in MetaMask**

7. **Wait 10-30 seconds**

8. **Success!**
   - Bid appears in "All Bids" list
   - Shows your address and amount

### 7.5 Revise Your Bid

**Test bid revision:**

1. **Open the same tender again**

2. **You'll see:** "You have an existing bid of 50000"

3. **Enter new amount:** `75000`

4. **Click "Revise Bid"**

5. **Confirm in MetaMask**

6. **Success!** Bid updated to 75000

✅ **Bid revision works!**

### 7.6 Vote on a Tender

**Test voting feature:**

1. **Open any active tender**

2. **Click "Vote on this Tender" button**

3. **Confirm in MetaMask**

4. **Success!** Vote count increases

5. **Try voting again:**
   - Error: "You have already voted"
   - This proves the constraint works!

✅ **Voting works!**

### 7.7 Test Constraints

**Try these to verify security:**

**Constraint 1: Creator cannot bid on own tender**
- Create a tender
- Try to bid on it
- Should get error: "Tender creator cannot bid"
- ✅ Constraint working!

**Constraint 2: Cannot vote twice**
- Vote on a tender
- Try voting again
- Should get error: "Already voted"
- ✅ Constraint working!

**Constraint 3: Cannot bid after deadline**
- Wait for a tender to expire
- Try to bid
- Should get error: "Bidding time has ended"
- ✅ Constraint working!

---

## 🏆 Advanced Testing (Optional)

### Award a Tender

**If you created a tender and it has expired:**

1. **Wait for tender duration to pass** (check end time)

2. **Go to "All Tenders"**

3. **Tender shows "Ended" status** (orange badge)

4. **Click on it**

5. **You'll see "Award Tender to Highest Bidder" button**

6. **Click it**

7. **Confirm in MetaMask**

8. **Success!**
   - Winner announced with 🏆
   - Shows winning address and amount
   - Tender status changes to "Awarded"

✅ **Complete workflow tested!**

---

## 🔍 View on Blockchain

**See your transactions on the real blockchain:**

1. **Go to:** https://sepolia.etherscan.io/address/0x70fD4F0b664271071Cd50979130070B95DeA9559

2. **You'll see:**
   - All contract transactions
   - Your transactions included!
   - Gas fees paid
   - Timestamps
   - Complete transparency

3. **Click on any transaction** to see details

**This proves everything is on the real blockchain!**

---

## 🐛 Troubleshooting

### Problem: "Please install MetaMask"

**Solution:**
- Install MetaMask browser extension
- Refresh the page
- Click "Connect Wallet"

---

### Problem: "Failed to connect wallet"

**Solution:**
1. Make sure MetaMask is unlocked
2. Check you're on Sepolia network (not Ethereum Mainnet!)
3. Refresh the page
4. Try connecting again

---

### Problem: "User is not registered"

**Solution:**
- You need to be registered first
- Send me your MetaMask address
- Wait for me to register you
- Then try again

---

### Problem: "Insufficient funds"

**Solution:**
- You need more Sepolia ETH
- Go to faucet: https://www.alchemy.com/faucets/ethereum-sepolia
- Request more test ETH
- Wait 1-2 minutes
- Try transaction again

---

### Problem: Wrong Network Error

**You see:** Network shows "Ethereum" instead of "Sepolia"

**Solution:**
1. Open MetaMask
2. Click network dropdown (top-left)
3. Select "Sepolia Test Network"
4. Refresh the page
5. Try again

---

### Problem: "Port 8000 already in use"

**Solution:**
1. Stop the server (Ctrl + C in terminal)
2. Try a different port:
   ```
   python -m http.server 8001
   ```
3. Open: http://localhost:8001

---

### Problem: Dashboard not updating

**Solution:**
1. Hard refresh the page:
   - Windows: Ctrl + Shift + R
   - Mac: Cmd + Shift + R
2. Disconnect and reconnect wallet
3. Check console for errors (F12)

---

### Problem: Transactions taking too long

**Solution:**
- Testnet can be slow
- Wait 30-60 seconds
- Check MetaMask for pending transactions
- If stuck, try increasing gas fee in MetaMask

---

### Problem: Python not found

**Solution:**
1. Download Python: https://python.org/downloads/
2. During installation: CHECK "Add Python to PATH"
3. Restart computer
4. Try again

---

### Problem: Can't find files after download

**Solution:**
1. Check your Downloads folder
2. Extract the ZIP file
3. Move all files to Desktop/ChainTender folder
4. Make sure all 4 files are together in same folder

---

## 📞 Need Help?

**If you're stuck:**

1. **Check this guide again** - most issues are covered
2. **Check browser console** - Press F12, look for red errors
3. **Contact me:**
   - WhatsApp: [Your Number]
   - Email: [Your Email]
   - Phone: [Your Number]

**Send me:**
- Screenshot of the error
- What you were trying to do
- What happened instead

I'll help you fix it!

---

## ✅ Testing Checklist

Mark these as you complete them:

**Setup:**
- [ ] MetaMask installed
- [ ] Sepolia network added
- [ ] Got test ETH (0.5+ SepoliaETH)
- [ ] Downloaded all files
- [ ] Server running (localhost:8000)
- [ ] Wallet connected
- [ ] Registered by owner

**Basic Testing:**
- [ ] Dashboard loads and shows stats
- [ ] Can create a tender
- [ ] Tender appears in "All Tenders"
- [ ] Can click and view tender details
- [ ] Can place a bid
- [ ] Can revise a bid
- [ ] Can vote on a tender
- [ ] Cannot vote twice (error appears)

**Advanced Testing:**
- [ ] Creator cannot bid on own tender (error)
- [ ] Cannot bid after deadline (error)
- [ ] Can award tender after expiration
- [ ] Winner displayed correctly with 🏆
- [ ] Viewed transactions on Etherscan

**Report any bugs or issues to me!**

---

## 🎓 Understanding the System

### How It Works:

1. **Smart Contract:** Deployed on Sepolia blockchain
   - Contains all the rules and logic
   - Stores all tenders, bids, votes
   - Automatically selects highest bidder
   - Cannot be changed or manipulated

2. **Frontend:** HTML/CSS/JavaScript interface
   - Connects to MetaMask
   - Sends transactions to blockchain
   - Displays data from smart contract

3. **MetaMask:** Your wallet and gateway
   - Stores your private keys
   - Signs transactions
   - Pays gas fees

4. **Sepolia Testnet:** Test Ethereum blockchain
   - Free test ETH
   - Same as real Ethereum, but for testing
   - All transactions are public and permanent

---

## 📊 System Features

**What you can do:**
- ✅ Create tenders with deadlines
- ✅ Place bids on active tenders
- ✅ Revise bids before deadline
- ✅ Vote on tenders you're interested in
- ✅ Award contracts to highest bidder
- ✅ View all bids transparently
- ✅ See everything on blockchain explorer

**What the system prevents:**
- ❌ Tender creator bidding on own tender
- ❌ Voting more than once per tender
- ❌ Bidding after deadline
- ❌ Changing bids after award
- ❌ Unregistered users creating tenders

---

## 🎯 What to Test

**Focus on:**
1. **User Experience:** Is the interface easy to use?
2. **Functionality:** Do all features work correctly?
3. **Error Handling:** Are error messages clear?
4. **Performance:** How fast are transactions?
5. **Security:** Can you break any constraints?

**Take notes on:**
- Things that work well
- Things that could be improved
- Any bugs or errors you find
- Suggestions for new features

---

## 📝 Feedback Form

**After testing, please provide feedback on:**

1. **Ease of Setup (1-10):** _____
2. **User Interface (1-10):** _____
3. **Functionality (1-10):** _____
4. **Overall Experience (1-10):** _____

**Comments:**
- What worked well?
- What was confusing?
- What would you improve?
- Did you find any bugs?

**Send feedback to:** [Your Email]

---

## 🎉 You're Ready to Test!

**Summary of steps:**
1. ✅ Install MetaMask
2. ✅ Add Sepolia network
3. ✅ Get test ETH
4. ✅ Download files
5. ✅ Run local server
6. ✅ Send me your address
7. ✅ Wait for registration
8. ✅ Connect wallet
9. ✅ Start testing!

**Time investment:** 15-20 minutes setup, then unlimited testing!

**Questions?** Contact me anytime!

**Happy Testing!** 🚀

---

## 📚 Additional Resources

**Learn More:**
- MetaMask Guide: https://metamask.io/faqs/
- Ethereum Basics: https://ethereum.org/en/developers/docs/
- Sepolia Explorer: https://sepolia.etherscan.io/

**Our Contract:**
- Address: `0x70fD4F0b664271071Cd50979130070B95DeA9559`
- Network: Sepolia Testnet
- Explorer: https://sepolia.etherscan.io/address/0x70fD4F0b664271071Cd50979130070B95DeA9559

---

**Version:** 1.0  
**Last Updated:** [Today's Date]  
**Created by:** [Your Name]  
**Project:** ChainTender - Decentralized Tender Management System
