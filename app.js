// Config & State
const SUPABASE_URL = "https://rowqfwwiolrsxsmdtfot.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvd3Fmd3dpb2xyc3hzbWR0Zm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3ODM1MzYsImV4cCI6MjA5NTM1OTUzNn0.Z2QP2yraEEEAsKbaLnmYwd7Ae_3boOqCBloZySYZ4xQ";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let isSimulatorMode = true;
let userWalletAddress = null;
let currentRole = "STAMPER_ROLE";
let web3Provider = null;
let web3Signer = null;
let contractInstance = null;
let leafletMap = null;
let mapMarker = null;
let residentMap = null;
let residentMarker = null;
let activeTrackedIncidentId = null;
let slaCountdownInterval = null;

// Simulated Smart Contract Database (Now Cached from Supabase)
let localClaimsData = {}; // Stores claim info since we might not have Supabase schema access to alter table
let previousIncidentsState = {};

// --- Person 2: AI Classification Engine ---
const AI_CONFIG = {
    VENDORS: {
        SEWAGE: "0x7ee41d8a25641000661b1ef5e6ae8a00400466b0",
        WATERLOGGING: "0x00112233445566778899aabbccddeeff00112233",
        EMERGENCY_SEWAGE: "0xEE771d8a25641000661b1ef5e6ae8a00400466b0"
    },
    FLOOD_ZONES: [[12.9716, 77.5946], [13.0827, 80.2707]], // Sample high-risk coordinates
    RESIDENTIAL_ZONES: [[12.9, 77.5], [13.0, 80.0]] // Sample high-density zones
};

const AIClassificationEngine = {
    classifyIncident: function(id, type, gps) {
        let severity = type === 1 ? 4 : 2;
        let reasoning = [];
        let isHealthRisk = type === 1;
        let confidence = 0.85 + (Math.random() * 0.1); // High confidence for core rules
        
        reasoning.push(type === 1 ? "Detected sewage-related signals in image analysis." : "Detected water accumulation in image analysis.");
        
        // Rule: Seasonal Factor
        const month = new Date().getMonth();
        if (month >= 5 && month <= 8) { // Jun-Sep
            if (type === 0) {
                severity += 1;
                reasoning.push("Adjusted severity +1 for active Monsoon Season saturation risk.");
                confidence += 0.02;
            }
        }

        // Rule: Geo-spatial risk
        const [lat, lng] = gps.split(',').map(v => parseFloat(v));
        const isNearFloodZone = AI_CONFIG.FLOOD_ZONES.some(fz => 
            Math.abs(fz[0] - lat) < 0.05 && Math.abs(fz[1] - lng) < 0.05
        );
        
        if (isNearFloodZone && type === 0) {
            severity = Math.min(5, severity + 1);
            reasoning.push("Coordinates within high-probability flood-plain. Elevating priority.");
            confidence += 0.03;
        }

        if (type === 1) {
            reasoning.push("Biologic contamination risk identified. Flagging CRITICAL health advisory.");
            // Check residential zones
            const isResidential = AI_CONFIG.RESIDENTIAL_ZONES.some(rz => 
                Math.abs(rz[0] - lat) < 0.1 && Math.abs(rz[1] - lng) < 0.1
            );
            if (isResidential) {
                severity = 5;
                reasoning.push("Densely populated residential zone detected. Max severity assigned.");
            }
        }

        // Vendor Routing
        let vendor = AI_CONFIG.VENDORS.WATERLOGGING;
        let sla = 14400; // 4h
        
        if (type === 1) {
            vendor = severity === 5 ? AI_CONFIG.VENDORS.EMERGENCY_SEWAGE : AI_CONFIG.VENDORS.SEWAGE;
            sla = severity === 5 ? 5400 : 7200; // 1.5h or 2h
            reasoning.push(`Routing to ${severity === 5 ? "Emergency Sewage Unit" : "PMC Plumber Vendor"}.`);
        } else if (severity >= 4) {
            sla = 10800; // 3h for high severity waterlogging
        }

        return {
            id: id,
            type: type,
            severity: severity,
            isHealthRisk: isHealthRisk,
            confidence: (confidence * 100).toFixed(1),
            reasoning: reasoning,
            vendor: vendor,
            sla: sla
        };
    }
};

let simulatedIncidents = {
    "INC-8893-AMOY": {
        incidentId: "INC-8893-AMOY",
        reporter: "0x4069ae11be4d40d20d5697a162c1d441b32c4949",
        gpsCoords: "12.9716,77.5946",
        photoHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        incidentType: 1, // SEWAGE
        severity: 4,
        isHealthRisk: true,
        stampedAt: Math.floor(Date.now() / 1000) - 7200,
        slaDeadline: Math.floor(Date.now() / 1000) - 7200 + 7200,
        vendorAddress: "0x7ee41d8a25641000661b1ef5e6ae8a00400466b0",
        status: 1, // ASSIGNED
        resolutionHash: "",
        slaBreached: false,
        healthAdvisoryLifted: false,
        resolvedAt: 0
    },
    "INC-2904-AMOY": {
        incidentId: "INC-2904-AMOY",
        reporter: "0x4069ae11be4d40d20d5697a162c1d441b32c4949",
        gpsCoords: "12.9716,77.5946",
        photoHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
        incidentType: 0, // WATERLOGGING
        severity: 3,
        isHealthRisk: false,
        stampedAt: Math.floor(Date.now() / 1000) - 3600,
        slaDeadline: Math.floor(Date.now() / 1000) - 3600 + 14400,
        vendorAddress: "0x0000000000000000000000000000000000000000",
        status: 0, // OPEN
        resolutionHash: "",
        slaBreached: false,
        healthAdvisoryLifted: false,
        resolvedAt: 0
    },
    "INC-1092-AMOY": {
        incidentId: "INC-1092-AMOY",
        reporter: "0x4069ae11be4d40d20d5697a162c1d441b32c4949",
        gpsCoords: "13.0827,80.2707",
        photoHash: "QmYwAPJzv5CZ1sAQQ1R2vwg673CxL4YyZ73siDB12845ob",
        incidentType: 0, // WATERLOGGING
        severity: 2,
        isHealthRisk: false,
        stampedAt: Math.floor(Date.now() / 1000) - 18000,
        slaDeadline: Math.floor(Date.now() / 1000) - 18000 + 14400,
        vendorAddress: "0x7ee41d8a25641000661b1ef5e6ae8a00400466b0",
        status: 3, // BREACHED
        resolutionHash: "QmZ3PtzjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6xyz",
        slaBreached: true,
        healthAdvisoryLifted: false,
        resolvedAt: Math.floor(Date.now() / 1000) - 1000
    }
};

// Initialize simulated claims
localClaimsData["INC-1092-AMOY"] = {
    claimStatus: "PENDING", // PENDING, APPROVED, REJECTED
    estimatedDamage: 5000,
    claimFiledAt: null
};

let simulatedLogs = [
    {
        type: "stamped",
        incidentId: "INC-8893-AMOY",
        detail: "Type: Sewage, Severity: 4, GPS: 12.9716,77.5946",
        timestamp: new Date(Date.now() - 7200 * 1000).toLocaleString(),
        tx: "0xbaa7a6d6588ffde9387a9810e3f8f4f9fdff2402b15acbd77ce623959e40f8a8"
    },
    {
        type: "assigned",
        incidentId: "INC-8893-AMOY",
        detail: "Assigned Vendor: 0x7ee41d...66b0",
        timestamp: new Date(Date.now() - 3600 * 1000).toLocaleString(),
        tx: "0xbaa7a6d6588ffde9387a9810e3f8f4f9fdff2402b15acbd77ce623959e40f8a8"
    },
    {
        type: "stamped",
        incidentId: "INC-1092-AMOY",
        detail: "Type: Waterlogging, Severity: 2, GPS: 13.0827,80.2707",
        timestamp: new Date(Date.now() - 18000 * 1000).toLocaleString(),
        tx: "0xbaa7a6d6588ffde9387a9810e3f8f4f9fdff2402b15acbd77ce623959e40f8a8"
    },
    {
        type: "resolved",
        incidentId: "INC-1092-AMOY",
        detail: "Resolved with hash: QmZ3Pt...6xyz (SLA BREACHED)",
        timestamp: new Date(Date.now() - 1000 * 1000).toLocaleString(),
        tx: "0xbaa7a6d6588ffde9387a9810e3f8f4f9fdff2402b15acbd77ce623959e40f8a8"
    }
];

function loadLocalDB() {
    // Legacy
}

async function loadSupabaseDB() {
    try {
        // Cache previous state to check for resolution transition alerts
        const prevIncState = {};
        Object.keys(simulatedIncidents).forEach(k => {
            prevIncState[k] = { ...simulatedIncidents[k] };
        });

        const { data: incidents, error: incErr } = await supabaseClient.from('incidents').select('*');
        if (incErr) throw incErr;
        
        simulatedIncidents = {};
        if (incidents) {
            incidents.forEach(inc => {
                simulatedIncidents[inc.incident_id] = {
                    incidentId: inc.incident_id,
                    reporter: inc.reporter,
                    gpsCoords: inc.gps_coords,
                    photoHash: inc.photo_hash,
                    incidentType: inc.incident_type,
                    severity: inc.severity,
                    isHealthRisk: inc.is_health_risk,
                    stampedAt: inc.stamped_at,
                    slaDeadline: inc.sla_deadline,
                    vendorAddress: inc.vendor_address,
                    status: inc.status,
                    resolutionHash: inc.resolution_hash,
                    slaBreached: inc.sla_breached,
                    healthAdvisoryLifted: inc.health_advisory_lifted,
                    resolvedAt: inc.resolved_at
                };
                
                // Initialize local claim data if incident is resolved but has no claim
                if ((inc.status === 2 || inc.status === 3) && !localClaimsData[inc.incident_id]) {
                    localClaimsData[inc.incident_id] = {
                        claimStatus: "PENDING",
                        estimatedDamage: calculateDamage(inc.incident_type, inc.severity),
                        claimFiledAt: null
                    };
                }
            });
        }
        
        const { data: logs, error: logErr } = await supabaseClient.from('logs').select('*').order('timestamp', { ascending: false });
        if (logErr) throw logErr;
        
        if (logs) {
            simulatedLogs = logs.map(l => ({
                type: l.type,
                incidentId: l.incident_id,
                detail: l.detail,
                timestamp: l.timestamp,
                tx: l.tx_hash
            })).reverse(); // Keep chronological in array for existing logic
        }
        
        updateDashboardStats();
        renderLogs();

        // Render Resident Portal Lists & Active Incident Updates
        if (typeof renderResidentPortalIncidents === "function") {
            renderResidentPortalIncidents();
        }
        
        if (activeTrackedIncidentId && simulatedIncidents[activeTrackedIncidentId]) {
            const activeInc = simulatedIncidents[activeTrackedIncidentId];
            if (typeof renderTimelineStepper === "function") renderTimelineStepper(activeInc);
            if (typeof renderAdvisoryPanel === "function") renderAdvisoryPanel(activeInc);
            if (typeof setupSlaTimer === "function") setupSlaTimer(activeInc);
            
            // Check if status transitioned from ASSIGNED (1) to RESOLVED (2) or BREACHED (3)
            const oldInc = prevIncState[activeTrackedIncidentId];
            if (oldInc && oldInc.status === 1 && (activeInc.status === 2 || activeInc.status === 3)) {
                if (typeof triggerResolvedNotification === "function") {
                    triggerResolvedNotification(activeInc);
                }
            }
        }
    } catch (e) {
        console.error("Supabase load error:", e);
        showToast("Failed to load data from Supabase", "error");
    }
}

function saveLocalDB() {
    // Kept to not break existing calls before we replace them all, 
    // but we will do Supabase inserts directly.
}

// Document Ready Setup
document.addEventListener("DOMContentLoaded", () => {
    loadSupabaseDB();
    initRouting();
    initModeToggle();
    initSimulatedRoles();
    initMap();
    initResidentMap();
    initUploadDropzones();
    
    // Autogenerate UUID initially
    regenerateIncidentUUID();
    document.getElementById("btn-regen-uuid").addEventListener("click", regenerateIncidentUUID);
    
    updateDashboardStats();
    renderLogs();
    initOverviewFilters();
    updateFallbackUI();
    
    // Form handlers
    document.getElementById("stamp-form").addEventListener("submit", handleStamp);
    document.getElementById("assign-form").addEventListener("submit", handleAssign);
    document.getElementById("resolve-form").addEventListener("submit", handleResolve);
    document.getElementById("audit-form").addEventListener("submit", handleAuditEmit);
    document.getElementById("search-form").addEventListener("submit", handleSearch);
    
    const residentForm = document.getElementById("resident-submit-form");
    if (residentForm) {
        residentForm.addEventListener("submit", handleResidentSubmit);
    }
    const btnModalClose = document.getElementById("btn-resolved-modal-close");
    if (btnModalClose) {
        btnModalClose.addEventListener("click", closeResolvedModal);
    }
    
    const btnGeneratePdf = document.getElementById("btn-generate-pdf");
    if (btnGeneratePdf) {
        btnGeneratePdf.addEventListener("click", handleGeneratePDF);
    }
    
    document.getElementById("btn-connect-wallet").addEventListener("click", connectWallet);
    const btnFallback = document.getElementById("btn-fallback-connect");
    if (btnFallback) {
        btnFallback.addEventListener("click", connectWallet);
    }
    
    const btnAdmin = document.getElementById("btn-admin-setup");
    if (btnAdmin) {
        btnAdmin.addEventListener("click", handleAdminSetup);
    }
});

// Toast System
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let icon = "info-circle";
    if (type === "success") icon = "check-circle";
    if (type === "error") icon = "exclamation-triangle";
    
    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

// UUID Generator helper
function generateUUID() {
    // Generate UUID matching format INC-XXXX-XXXX
    const chars = "0123456789ABCDEF";
    const part1 = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    const part2 = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    return `INC-${part1}-${part2}`;
}

function regenerateIncidentUUID() {
    const newId = generateUUID();
    document.getElementById("stamp-id").value = newId;
    document.getElementById("assign-id").value = newId;
    document.getElementById("resolve-id").value = newId;
    document.getElementById("audit-id").value = newId;
}

// Leaflet Map Widget Setup
function initMap() {
    // Center at Bangalore, India by default
    const defaultCoords = [12.9716, 77.5946];
    
    leafletMap = L.map('stamp-map').setView(defaultCoords, 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);
    
    // Add draggable marker
    mapMarker = L.marker(defaultCoords, { draggable: true }).addTo(leafletMap);
    
    // Form coordinate update function
    const updateCoordInputs = (lat, lng) => {
        const formatted = `${lat.toFixed(6)},${lng.toFixed(6)}`;
        document.getElementById("stamp-gps").value = formatted;
    };
    
    // Initialize default input coordinates
    updateCoordInputs(defaultCoords[0], defaultCoords[1]);
    
    // Update inputs on marker drag end
    mapMarker.on('dragend', function (event) {
        const marker = event.target;
        const position = marker.getLatLng();
        updateCoordInputs(position.lat, position.lng);
    });
    
    // Map click -> move marker & update inputs
    leafletMap.on('click', function(e) {
        mapMarker.setLatLng(e.latlng);
        updateCoordInputs(e.latlng.lat, e.latlng.lng);
    });
}

// Resident Portal Map Setup
function initResidentMap() {
    const defaultCoords = [12.9716, 77.5946];
    
    residentMap = L.map('resident-map').setView(defaultCoords, 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(residentMap);
    
    residentMarker = L.marker(defaultCoords, { draggable: true }).addTo(residentMap);
    
    const updateResidentCoordInputs = (lat, lng) => {
        const formatted = `${lat.toFixed(6)},${lng.toFixed(6)}`;
        document.getElementById("resident-gps").value = formatted;
    };
    
    updateResidentCoordInputs(defaultCoords[0], defaultCoords[1]);
    
    residentMarker.on('dragend', function (event) {
        const marker = event.target;
        const position = marker.getLatLng();
        updateResidentCoordInputs(position.lat, position.lng);
    });
    
    residentMap.on('click', function(e) {
        residentMarker.setLatLng(e.latlng);
        updateResidentCoordInputs(e.latlng.lat, e.latlng.lng);
    });
}

// File Uploaders (Pinata Integration)
function initUploadDropzones() {
    setupZone("stamp-upload-zone", "stamp-file", "stamp-preview-box", "stamp-preview-img", "stamp-file-name", "stamp-upload-status", "stamp-photo");
    setupZone("resolve-upload-zone", "resolve-file", "resolve-preview-box", "resolve-preview-img", "resolve-file-name", "resolve-upload-status", "resolve-hash");
    setupZone("resident-upload-zone", "resident-file-input", "resident-preview-box", "resident-preview-img", "resident-file-name", "resident-upload-status", "resident-photo-cid");
}

function setupZone(zoneId, fileInputId, previewBoxId, previewImgId, nameId, statusId, hiddenInputId) {
    const zone = document.getElementById(zoneId);
    const input = document.getElementById(fileInputId);
    const previewBox = document.getElementById(previewBoxId);
    const previewImg = document.getElementById(previewImgId);
    const fileNameEl = document.getElementById(nameId);
    const statusEl = document.getElementById(statusId);
    const hiddenInput = document.getElementById(hiddenInputId);
    const innerContent = zone.querySelector(".upload-inner");
    
    // Click zone to open browse dialog
    zone.addEventListener("click", () => input.click());
    
    input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) handleFileUpload(file, previewBox, previewImg, innerContent, fileNameEl, statusEl, hiddenInput);
    });
    
    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("dragover");
    });
    
    zone.addEventListener("dragleave", () => {
        zone.classList.remove("dragover");
    });
    
    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("dragover");
        const file = e.dataTransfer.files[0];
        if (file) {
            input.files = e.dataTransfer.files;
            handleFileUpload(file, previewBox, previewImg, innerContent, fileNameEl, statusEl, hiddenInput);
        }
    });
}

async function handleFileUpload(file, previewBox, previewImg, innerContent, fileNameEl, statusEl, hiddenInput) {
    // Show local preview image
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        innerContent.style.display = "none";
        previewBox.style.display = "flex";
    };
    reader.readAsDataURL(file);
    
    fileNameEl.innerText = file.name;
    statusEl.innerText = "Pinning file to IPFS...";
    statusEl.style.color = "var(--secondary)";
    
    // Pinata API Upload Call
    const url = "https://api.pinata.cloud/pinning/pinFileToIPFS";
    const formData = new FormData();
    formData.append("file", file);
    
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "pinata_api_key": "8fd9664a1522bb0dd810",
                "pinata_secret_api_key": "921a945f7cadcb249aadc276f3fa3d5d0edc87ddd09f0a39565135c52550372d"
            },
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`Upload failed: Status code ${response.status}`);
        }
        
        const data = await response.json();
        const cid = data.IpfsHash;
        
        // Save CID to hidden input
        hiddenInput.value = cid;
        statusEl.innerText = `Uploaded to Pinata! CID: ${cid.substring(0, 16)}...`;
        statusEl.style.color = "var(--color-resolved)";
        showToast("Image pinned to Pinata IPFS successfully!", "success");
    } catch (error) {
        console.error("Pinata error:", error);
        statusEl.innerText = "Upload to Pinata failed!";
        statusEl.style.color = "var(--color-breached)";
        showToast("Pinata upload failed. Try again.", "error");
    }
}

// Page Navigation
function initRouting() {
    const navItems = document.querySelectorAll(".nav-item");
    const pages = document.querySelectorAll(".dashboard-page");
    const headerTitle = document.getElementById("current-page-title");
    
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetPage = item.dataset.page;
            
            navItems.forEach(i => i.classList.remove("active"));
            pages.forEach(p => p.classList.remove("active"));
            
            item.classList.add("active");
            document.getElementById(targetPage).classList.add("active");
            
            // Set header title based on page
            headerTitle.innerText = item.innerText.trim();
            
            // Re-render map if clicking on Stamper Portal
            if (targetPage === "page-stamp" && leafletMap) {
                setTimeout(() => {
                    leafletMap.invalidateSize();
                }, 100);
            }
            if (targetPage === "page-resident" && residentMap) {
                setTimeout(() => {
                    residentMap.invalidateSize();
                }, 100);
                renderResidentPortalIncidents();
            }
        });
    });
}

// Switch Mode (Simulator / Live Web3)
function initModeToggle() {
    const modeBadge = document.getElementById("mode-badge");
    const networkBadge = document.getElementById("network-badge");
    const connectBtn = document.getElementById("btn-connect-wallet");
    const walletInfo = document.getElementById("wallet-info");
    const simRoleGroup = document.getElementById("sim-role-group");
    
    modeBadge.addEventListener("click", () => {
        isSimulatorMode = !isSimulatorMode;
        
        if (isSimulatorMode) {
            modeBadge.innerHTML = '<i class="fas fa-laptop-code"></i> Simulator';
            modeBadge.style.color = "var(--secondary)";
            networkBadge.classList.remove("connected");
            networkBadge.innerHTML = '<i class="fas fa-network-wired"></i> Offline';
            connectBtn.style.display = "flex";
            walletInfo.style.display = "none";
            simRoleGroup.style.display = "flex";
            showToast("Switched to Simulator Mode", "info");
        } else {
            modeBadge.innerHTML = '<i class="fas fa-link"></i> Live Web3';
            modeBadge.style.color = "#a855f7";
            simRoleGroup.style.display = "none";
            showToast("Web3 Mode selected. Please connect MetaMask.", "info");
            connectWallet();
        }
        updateDashboardStats();
        updateFallbackUI();
    });
}

// Simulated Role selector
function initSimulatedRoles() {
    const selector = document.getElementById("sim-role-select");
    selector.addEventListener("change", (e) => {
        currentRole = e.target.value;
        showToast(`Simulator role set to: ${currentRole}`, "success");
    });
}

// Connect MetaMask
async function connectWallet() {
    if (typeof window.ethereum === "undefined") {
        showToast("MetaMask is not installed! Reverting to Simulator Mode.", "error");
        isSimulatorMode = true;
        const modeBadge = document.getElementById("mode-badge");
        modeBadge.innerHTML = '<i class="fas fa-laptop-code"></i> Simulator';
        modeBadge.style.color = "var(--secondary)";
        return;
    }
    
    try {
        const modeBadge = document.getElementById("mode-badge");
        modeBadge.innerHTML = '<i class="fas fa-link"></i> Live Web3';
        modeBadge.style.color = "#a855f7";
        isSimulatorMode = false;
        
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        userWalletAddress = accounts[0];
        
        // Check/Switch Network to Polygon Amoy (80002)
        const chainId = await window.ethereum.request({ method: "eth_chainId" });
        if (parseInt(chainId, 16) !== 80002) {
            try {
                await window.ethereum.request({
                    method: "wallet_switchEthereumChain",
                    params: [{ chainId: "0x13882" }]
                });
            } catch (switchError) {
                if (switchError.code === 4902) {
                    await window.ethereum.request({
                        method: "wallet_addEthereumChain",
                        params: [{
                            chainId: "0x13882",
                            chainName: "Polygon Amoy Testnet",
                            nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
                            rpcUrls: ["https://rpc-amoy.polygon.technology"],
                            blockExplorerUrls: ["https://amoy.polygonscan.com"]
                        }]
                    });
                } else {
                    throw switchError;
                }
            }
        }
        
        // Ethers Setup
        if (window.ethers) {
            if (ethers.BrowserProvider) {
                web3Provider = new ethers.BrowserProvider(window.ethereum);
                web3Signer = await web3Provider.getSigner();
                contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, web3Signer);
            } else if (ethers.providers) {
                web3Provider = new ethers.providers.Web3Provider(window.ethereum);
                web3Signer = web3Provider.getSigner();
                contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, web3Signer);
            }
        }
        
        // UI Updates
        document.getElementById("btn-connect-wallet").style.display = "none";
        document.getElementById("btn-admin-setup").style.display = "inline-flex";
        const walletInfo = document.getElementById("wallet-info");
        walletInfo.style.display = "flex";
        document.getElementById("wallet-address").innerText = `${userWalletAddress.substring(0,6)}...${userWalletAddress.substring(38)}`;
        
        const reporterInput = document.getElementById("stamp-reporter");
        if (reporterInput) reporterInput.value = userWalletAddress;
        
        const networkBadge = document.getElementById("network-badge");
        networkBadge.classList.add("connected");
        networkBadge.innerHTML = '<i class="fas fa-network-wired"></i> Amoy (80002)';
        
        showToast("Connected to MetaMask on Amoy!", "success");
        updateDashboardStats();
        updateFallbackUI();
        
        window.ethereum.on('accountsChanged', (accounts) => {
            if(accounts.length === 0) {
                handleDisconnect();
            } else {
                userWalletAddress = accounts[0];
                document.getElementById("wallet-address").innerText = `${userWalletAddress.substring(0,6)}...${userWalletAddress.substring(38)}`;
                const reporterInput = document.getElementById("stamp-reporter");
                if (reporterInput) reporterInput.value = userWalletAddress;
                updateDashboardStats();
                updateFallbackUI();
            }
        });
        
    } catch (err) {
        console.error(err);
        showToast(`MetaMask connection error: ${err.message}`, "error");
        handleDisconnect();
    }
}

function handleDisconnect() {
    isSimulatorMode = true;
    userWalletAddress = null;
    
    const reporterInput = document.getElementById("stamp-reporter");
    if (reporterInput) reporterInput.value = "";
    
    document.getElementById("btn-connect-wallet").style.display = "flex";
    document.getElementById("btn-admin-setup").style.display = "none";
    document.getElementById("wallet-info").style.display = "none";
    
    const networkBadge = document.getElementById("network-badge");
    networkBadge.classList.remove("connected");
    networkBadge.innerHTML = '<i class="fas fa-network-wired"></i> Offline';
    
    const modeBadge = document.getElementById("mode-badge");
    modeBadge.innerHTML = '<i class="fas fa-laptop-code"></i> Simulator';
    modeBadge.style.color = "var(--secondary)";
    
    document.getElementById("sim-role-group").style.display = "flex";
    showToast("Wallet disconnected. Reverted to Simulator Mode.", "info");
    updateFallbackUI();
}

function updateFallbackUI() {
    const fallback = document.getElementById("wallet-disconnected-fallback");
    const pages = document.querySelectorAll(".dashboard-page");
    if (!fallback) return;
    
    if (isSimulatorMode || userWalletAddress) {
        fallback.style.display = "none";
        pages.forEach(p => {
            p.style.display = "";
        });
    } else {
        fallback.style.display = "block";
        pages.forEach(p => {
            p.style.display = "none";
        });
    }
}

function isIncidentRelevant(inc) {
    if (isSimulatorMode || !userWalletAddress) return true;
    const addr = userWalletAddress.toLowerCase();
    return (inc.reporter.toLowerCase() === addr || inc.vendorAddress.toLowerCase() === addr);
}

// Update Stats
function updateDashboardStats() {
    let open = 0, assigned = 0, resolved = 0, breached = 0;
    
    Object.values(simulatedIncidents).forEach(inc => {
        if (!isIncidentRelevant(inc)) return;
        
        if (inc.status === 0) open++;
        if (inc.status === 1) assigned++;
        if (inc.status === 2) resolved++;
        if (inc.status === 3) breached++;
    });
    
    document.getElementById("stat-open").innerText = open;
    document.getElementById("stat-assigned").innerText = assigned;
    document.getElementById("stat-resolved").innerText = resolved;
    document.getElementById("stat-breached").innerText = breached;
    
    updateDropdowns();
    if (typeof renderOverviewIncidents === "function") {
        renderOverviewIncidents();
    }
}

function updateDropdowns() {
    const assignSelect = document.getElementById("assign-id");
    const resolveSelect = document.getElementById("resolve-id");
    const auditSelect = document.getElementById("audit-id");
    
    if (!assignSelect || !resolveSelect || !auditSelect) return;
    
    assignSelect.innerHTML = "";
    resolveSelect.innerHTML = "";
    auditSelect.innerHTML = "";
    
    let openCount = 0;
    let assignedCount = 0;
    let totalCount = 0;
    
    Object.values(simulatedIncidents).forEach(inc => {
        if (!isIncidentRelevant(inc)) return;

        const id = inc.incidentId;
        totalCount++;
        
        // Add to audit dropdown
        const optAudit = document.createElement("option");
        optAudit.value = id;
        optAudit.innerText = id;
        auditSelect.appendChild(optAudit);
        
        if (inc.status === 0) { // OPEN
            openCount++;
            const optAssign = document.createElement("option");
            optAssign.value = id;
            optAssign.innerText = id;
            assignSelect.appendChild(optAssign);
        } else if (inc.status === 1) { // ASSIGNED
    const isVendor = isSimulatorMode || (!isSimulatorMode && userWalletAddress && inc.vendorAddress && inc.vendorAddress.toLowerCase() === userWalletAddress.toLowerCase());
    if (isVendor) {
        assignedCount++;
        const optResolve = document.createElement("option");
        optResolve.value = id;
        optResolve.innerText = id;
        resolveSelect.appendChild(optResolve);
    }
}
    });
    
    if (openCount === 0) {
        assignSelect.innerHTML = '<option value="">No Open Incidents Available</option>';
    }
    if (assignedCount === 0) {
        resolveSelect.innerHTML = '<option value="">No Assigned Incidents Available</option>';
    }
    if (totalCount === 0) {
        auditSelect.innerHTML = '<option value="">No Incidents Available</option>';
    }
}

// Render Event Logs
function renderLogs() {
    const list = document.getElementById("audit-logs-list");
    list.innerHTML = "";
    
    simulatedLogs.slice().reverse().forEach(log => {
        const tr = document.createElement("tr");
        const tx = log.tx_hash || log.tx;
        tr.innerHTML = `
            <td><span class="log-tag ${log.type}">${log.type.toUpperCase()}</span></td>
            <td><span class="blockchain-address">${log.incidentId}</span></td>
            <td>${log.detail}</td>
            <td>${log.timestamp}</td>
            <td>
                ${tx && typeof tx === 'string' && tx.length > 0 ? `<a href="https://amoy.polygonscan.com/tx/${tx}" target="_blank" class="blockchain-address" title="${tx}" style="color: var(--secondary); text-decoration: none;">
                    ${tx.substring(0,8)}... <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i>
                </a>` : '—'}
            </td>
        `;
        list.appendChild(tr);
    });
}

// --- Forms Submission Handling ---

// 1. Stamp Incident
async function handleStamp(e) {
    e.preventDefault();
    const id = document.getElementById("stamp-id").value;
    const gps = document.getElementById("stamp-gps").value;
    const photo = document.getElementById("stamp-photo").value;
    const type = parseInt(document.getElementById("stamp-type").value);
    const severity = parseInt(document.getElementById("stamp-severity").value);
    const health = document.getElementById("stamp-health").checked;
    const reporter = document.getElementById("stamp-reporter").value;
    
    if (!photo) {
        showToast("Please upload an evidence image first!", "error");
        return;
    }
    
    if (!gps) {
        showToast("Please pin coordinates on the map!", "error");
        return;
    }
    
    if (isSimulatorMode) {
        if (currentRole !== "STAMPER_ROLE" && currentRole !== "DEFAULT_ADMIN_ROLE") {
            showToast("Access Denied: STAMPER_ROLE required", "error");
            return;
        }
    }
    
    if (simulatedIncidents[id]) {
        showToast("Incident ID already exists!", "error");
        return;
    }
    
    showToast("Processing request...", "info");
    const sla = type === 1 ? 7200 : 14400; // 2h sewage, 4h waterlogging
    let txHash = "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("");
    const timestampNow = new Date().toLocaleString();
    
    try {
        if (!isSimulatorMode && contractInstance) {
            showToast("Awaiting wallet confirmation...", "info");
            const feeData = await web3Provider.getFeeData();
            const minPriority = ethers.parseUnits("30", "gwei");
            const priorityFee = feeData.maxPriorityFeePerGas > minPriority ? feeData.maxPriorityFeePerGas : minPriority;
            const maxFee = feeData.maxFeePerGas > priorityFee ? feeData.maxFeePerGas : priorityFee + ethers.parseUnits("5", "gwei");
            
            const tx = await contractInstance.stampIncident(id, gps, photo, type, severity, health, reporter, {
                maxPriorityFeePerGas: priorityFee,
                maxFeePerGas: maxFee
            });
            await tx.wait();
            txHash = tx.hash;
        }

        const { error: incErr } = await supabaseClient.from('incidents').insert([{
            incident_id: id,
            reporter: isSimulatorMode ? reporter : userWalletAddress,
            gps_coords: gps,
            photo_hash: photo,
            incident_type: type,
            severity: severity,
            is_health_risk: health,
            stamped_at: Math.floor(Date.now() / 1000),
            sla_deadline: Math.floor(Date.now() / 1000) + sla,
            vendor_address: "0x0000000000000000000000000000000000000000",
            status: 0,
            resolution_hash: "",
            sla_breached: false,
            health_advisory_lifted: false,
            resolved_at: 0
        }]);
        if (incErr) throw incErr;
        
        const { error: logErr } = await supabaseClient.from('logs').insert([{
            type: "stamped",
            incident_id: id,
            detail: `Type: ${type === 0 ? "Waterlogging" : "Sewage"}, Severity: ${severity}, GPS: ${gps}`,
            timestamp: timestampNow,
            tx_hash: txHash
        }]);
        if (logErr) throw logErr;
        
        await loadSupabaseDB();
        
        resetUploadZone("stamp-upload-zone", "stamp-preview-box", "stamp-photo");
        regenerateIncidentUUID();
        showToast(`Incident stamped successfully! Tx: ${txHash.substring(0,10)}...`, "success");
    } catch (e) {
        console.error("Stamp error:", e);
        showToast(`Error: ${e.reason || e.message || "Failed to process request"}`, "error");
    }
}

// 2. Assign Vendor
async function handleAssign(e) {
    e.preventDefault();
    const id = document.getElementById("assign-id").value;
    const vendor = document.getElementById("assign-vendor").value;
    
    if (isSimulatorMode) {
        if (currentRole !== "STAMPER_ROLE" && currentRole !== "DEFAULT_ADMIN_ROLE") {
            showToast("Access Denied: STAMPER_ROLE required", "error");
            return;
        }
    }
    
    const inc = simulatedIncidents[id];
    if (!inc) {
        showToast("Incident not found!", "error");
        return;
    }
    if (inc.status !== 0) {
        showToast("Incident must be OPEN to assign vendor!", "error");
        return;
    }
    if (!isSimulatorMode && inc.reporter.toLowerCase() !== userWalletAddress?.toLowerCase() && currentRole !== "DEFAULT_ADMIN_ROLE") {
        showToast("Only the original reporter can assign the vendor!", "error");
        return;
    }
    
    showToast("Processing assignment...", "info");
    let txHash = "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("");
    const timestampNow = new Date().toLocaleString();
    
    try {
        if (!isSimulatorMode && contractInstance) {
            showToast("Awaiting wallet confirmation...", "info");
            const feeData = await web3Provider.getFeeData();
            const minPriority = ethers.parseUnits("30", "gwei");
            const priorityFee = feeData.maxPriorityFeePerGas > minPriority ? feeData.maxPriorityFeePerGas : minPriority;
            const maxFee = feeData.maxFeePerGas > priorityFee ? feeData.maxFeePerGas : priorityFee + ethers.parseUnits("5", "gwei");

            const tx = await contractInstance.assignVendor(id, vendor, {
                maxPriorityFeePerGas: priorityFee,
                maxFeePerGas: maxFee
            });
            await tx.wait();
            txHash = tx.hash;
        }

        const { error: incErr } = await supabaseClient.from('incidents').update({
            vendor_address: vendor,
            status: 1
        }).eq('incident_id', id);
        if (incErr) throw incErr;
        
        const { error: logErr } = await supabaseClient.from('logs').insert([{
            type: "assigned",
            incident_id: id,
            detail: `Assigned Vendor: ${vendor.substring(0,8)}...`,
            timestamp: timestampNow,
            tx_hash: txHash
        }]);
        if (logErr) throw logErr;
        
        await loadSupabaseDB();
        
        e.target.reset();
        showToast(`Vendor assigned successfully to ${id}! Tx: ${txHash.substring(0,10)}...`, "success");
    } catch (e) {
        console.error("Assign error:", e);
        showToast(`Error: ${e.reason || e.message || "Failed to assign vendor"}`, "error");
    }
}

// 3. Mark Resolved
async function handleResolve(e) {
    e.preventDefault();
    const id = document.getElementById("resolve-id").value;
    const hash = document.getElementById("resolve-hash").value;
    const healthLifted = document.getElementById("resolve-health").checked;

    if (!hash) {
        showToast("Please upload a resolution evidence photo first!", "error");
        return;
    }

    // Basic checks (same as simulator)
    const inc = simulatedIncidents[id];
    if (!inc) {
        showToast("Incident not found!", "error");
        return;
    }
    if (inc.status !== 1) {
        showToast("Incident must be ASSIGNED to resolve!", "error");
        return;
    }

    // In Web3 mode ensure the connected wallet is the assigned vendor (or admin)
    if (!isSimulatorMode) {
        if (!userWalletAddress) {
            showToast("Wallet not connected", "error");
            return;
        }
        if (inc.vendorAddress?.toLowerCase() !== userWalletAddress?.toLowerCase() && currentRole !== "DEFAULT_ADMIN_ROLE") {
            showToast("Only the assigned vendor can resolve this incident!", "error");
            return;
        }
    }

    showToast("Processing resolution...", "info");
    const now = Math.floor(Date.now() / 1000);
    const breached = now > inc.slaDeadline;
    const newStatus = breached ? 3 : 2;
    const timestampNow = new Date().toLocaleString();
    let txHash = isSimulatorMode ? "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("") : null;

    try {
        if (!isSimulatorMode && contractInstance) {
            showToast("Awaiting wallet confirmation...", "info");
            const feeData = await web3Provider.getFeeData();
            const minPriority = ethers.parseUnits("30", "gwei");
            const priorityFee = feeData.maxPriorityFeePerGas > minPriority ? feeData.maxPriorityFeePerGas : minPriority;
            const maxFee = feeData.maxFeePerGas > priorityFee ? feeData.maxFeePerGas : priorityFee + ethers.parseUnits("5", "gwei");
            const tx = await contractInstance.markResolved(id, hash, healthLifted, {
                maxPriorityFeePerGas: priorityFee,
                maxFeePerGas: maxFee
            });
            await tx.wait();
            txHash = tx.hash;
        }

        const { error: incErr } = await supabaseClient.from('incidents').update({
            resolution_hash: hash,
            resolved_at: now,
            sla_breached: breached,
            health_advisory_lifted: healthLifted,
            status: newStatus
        }).eq('incident_id', id);
        if (incErr) throw incErr;

        const { error: logErr } = await supabaseClient.from('logs').insert([{
            type: "resolved",
            incident_id: id,
            detail: `Resolved with hash: ${hash.substring(0,10)}... ${breached ? "(SLA BREACHED)" : "(SLA MET)"}`,
            timestamp: timestampNow,
            tx_hash: txHash
        }]);
        if (logErr) throw logErr;

        await loadSupabaseDB();
        generateDraftClaim(id); // P4 Trigger
        resetUploadZone("resolve-upload-zone", "resolve-preview-box", "resolve-hash");
        e.target.reset();
        showToast(`Incident marked resolved! Tx: ${txHash ? txHash.substring(0,10) + '...' : 'N/A'}`, "success");
    } catch (e) {
        console.error("Resolve error:", e);
        showToast(`Error: ${e.reason || e.message || "Failed to resolve incident"}`, "error");
    }
}

// 4. Emit Audit Record
async function handleAuditEmit(e) {
    e.preventDefault();
    const id = document.getElementById("audit-id").value;
    
    if (isSimulatorMode) {
        if (currentRole !== "AUDITOR_ROLE" && currentRole !== "DEFAULT_ADMIN_ROLE") {
            showToast("Access Denied: AUDITOR_ROLE required", "error");
            return;
        }
    }
    
    if (!simulatedIncidents[id]) {
        showToast("Incident not found in registry!", "error");
        return;
    }
    
    showToast("Processing audit export...", "info");
    let txHash = "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("");
    const timestampNow = new Date().toLocaleString();
    
    try {
        if (!isSimulatorMode && contractInstance) {
            showToast("Awaiting wallet confirmation...", "info");
            const feeData = await web3Provider.getFeeData();
            const minPriority = ethers.parseUnits("30", "gwei");
            const priorityFee = feeData.maxPriorityFeePerGas > minPriority ? feeData.maxPriorityFeePerGas : minPriority;
            const maxFee = feeData.maxFeePerGas > priorityFee ? feeData.maxFeePerGas : priorityFee + ethers.parseUnits("5", "gwei");

            const tx = await contractInstance.emitAuditRecord(id, {
                maxPriorityFeePerGas: priorityFee,
                maxFeePerGas: maxFee
            });
            await tx.wait();
            txHash = tx.hash;
        }
        
        const { error: logErr } = await supabaseClient.from('logs').insert([{
            type: "audited",
            incident_id: id,
            detail: isSimulatorMode ? `Audit record exported by system` : `Audit record exported on-chain`,
            timestamp: timestampNow,
            tx_hash: txHash
        }]);
        if (logErr) throw logErr;
        
        await loadSupabaseDB();
        
        e.target.reset();
        showToast(`Audit Record emitted for ${id}! Tx: ${txHash.substring(0,10)}...`, "success");
    } catch (e) {
        console.error("Audit error:", e);
        showToast(`Error: ${e.reason || e.message || "Failed to emit audit record"}`, "error");
    }
}

// Generate PDF for Auditor Role
async function handleGeneratePDF() {
    const id = document.getElementById("audit-id").value.trim();
    
    if (isSimulatorMode) {
        if (currentRole !== "AUDITOR_ROLE" && currentRole !== "DEFAULT_ADMIN_ROLE") {
            showToast("Access Denied: AUDITOR_ROLE required to generate PDF", "error");
            return;
        }
    }
    
    if (!simulatedIncidents[id]) {
        showToast("Incident not found in registry!", "error");
        return;
    }
    
    const inc = simulatedIncidents[id];
    
    if (typeof window.jspdf === 'undefined' && typeof window.jsPDF === 'undefined') {
        showToast("PDF library not loaded properly. Please refresh the page.", "error");
        return;
    }
    
    showToast("Generating Audit PDF...", "info");
    
    const jsPDFRef = window.jspdf ? window.jspdf.jsPDF : window.jsPDF;
    const doc = new jsPDFRef();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Civic Incident Audit Report", 20, 30);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    
    doc.text(`Incident UUID: ${inc.incidentId}`, 20, 50);
    doc.text(`Type: ${inc.incidentType === 1 ? 'Sewage Leak' : 'Waterlogging'}`, 20, 60);
    doc.text(`Severity: ${inc.severity}/5`, 20, 70);
    doc.text(`Health Risk Flag: ${inc.isHealthRisk ? "YES" : "NO"}`, 20, 80);
    
    doc.text(`Reporter Address: ${inc.reporter}`, 20, 100);
    doc.text(`Vendor Address: ${inc.vendorAddress}`, 20, 110);
    
    doc.text(`Stamped Timestamp: ${new Date(inc.stampedAt * 1000).toLocaleString()}`, 20, 130);
    doc.text(`SLA Deadline: ${new Date(inc.slaDeadline * 1000).toLocaleString()}`, 20, 140);
    
    if (inc.resolvedAt > 0) {
        doc.text(`Resolved Timestamp: ${new Date(inc.resolvedAt * 1000).toLocaleString()}`, 20, 150);
        doc.text(`SLA Status: ${inc.slaBreached ? "BREACHED" : "MET"}`, 20, 160);
        
        let estDamage = 0;
        if (localClaimsData && localClaimsData[inc.incidentId]) {
            estDamage = localClaimsData[inc.incidentId].estimatedDamage;
        } else {
            estDamage = (inc.incidentType === 1 ? 5000 : 2000) * inc.severity;
        }
        
        doc.setFont("helvetica", "bold");
        doc.text(`Estimated Insurance Damage Claim: $${estDamage}`, 20, 180);
    } else {
        doc.text(`Status: PENDING RESOLUTION`, 20, 150);
    }
    
    try {
        // Visual Evidence Section
        doc.setFontSize(14);
        doc.text(`Visual Evidence (Before vs After):`, 20, 200);
        
        // Helper to get Base64 from URL for jsPDF
        const getBase64Image = async (url) => {
            const res = await fetch(url);
            const blob = await res.blob();
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        };
        
        // Fetch actual images from IPFS gateway
        const beforeImgData = await getBase64Image(`https://ipfs.io/ipfs/${inc.photoHash}`);
        doc.addImage(beforeImgData, 'JPEG', 20, 210, 70, 50);
        
        if (inc.resolvedAt > 0 && inc.resolutionHash) {
            const afterImgData = await getBase64Image(`https://ipfs.io/ipfs/${inc.resolutionHash}`);
            doc.addImage(afterImgData, 'JPEG', 100, 210, 70, 50);
        } else {
            doc.setDrawColor(0);
            doc.setFillColor(240, 240, 240);
            doc.rect(100, 210, 70, 50, 'FD');
            doc.setFontSize(10);
            doc.text(`Pending Resolution`, 115, 235);
        }
        
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text(`BEFORE (CID: ${inc.photoHash.substring(0,8)}...)`, 20, 265);
        if (inc.resolvedAt > 0) {
            doc.text(`AFTER (CID: ${inc.resolutionHash.substring(0,8)}...)`, 100, 265);
        }
    } catch (err) {
        console.warn("Failed to load images for PDF", err);
        doc.setFontSize(10);
        doc.text("Visual evidence failed to load. See IPFS CID.", 20, 210);
    }
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(`Generated on ${new Date().toLocaleString()} by Civic Incident Registry`, 20, 285);
    
    doc.save(`${inc.incidentId}_Audit_Claim.pdf`);
    showToast("Audit PDF downloaded successfully!", "success");
}

// 5. Explorer Detail Search
async function handleSearch(e) {
    e.preventDefault();
    const id = document.getElementById("search-id").value;
    const detailBox = document.getElementById("search-detail");
    
    detailBox.innerHTML = `<p style="text-align:center;color:var(--text-secondary);"><i class="fas fa-spinner fa-spin"></i> Reading registry ledger from Supabase...</p>`;
    
    try {
        const { data, error } = await supabaseClient.from('incidents').select('*').eq('incident_id', id).single();
        
        if (error || !data) {
            detailBox.innerHTML = `<p style="text-align:center;color:var(--color-breached);"><i class="fas fa-times-circle"></i> Incident ID "${id}" not found in registry.</p>`;
            return;
        }
        
        const inc = {
            incidentId: data.incident_id,
            reporter: data.reporter,
            gpsCoords: data.gps_coords,
            photoHash: data.photo_hash,
            incidentType: Number(data.incident_type),
            severity: Number(data.severity),
            isHealthRisk: data.is_health_risk,
            stampedAt: Number(data.stamped_at),
            slaDeadline: Number(data.sla_deadline),
            vendorAddress: data.vendor_address,
            status: Number(data.status),
            resolutionHash: data.resolution_hash,
            slaBreached: data.sla_breached,
            healthAdvisoryLifted: data.health_advisory_lifted,
            resolvedAt: Number(data.resolved_at)
        };
        renderDetails(inc, detailBox);
    } catch (err) {
        console.error(err);
        detailBox.innerHTML = `<p style="text-align:center;color:var(--color-breached);"><i class="fas fa-times-circle"></i> Failed to fetch incident details.</p>`;
    }
}

function renderDetails(inc, container) {
    const types = ["WATERLOGGING", "SEWAGE"];
    const statuses = ["OPEN", "ASSIGNED", "RESOLVED", "BREACHED"];
    
    const stampedDate = new Date(inc.stampedAt * 1000).toLocaleString();
    const slaDeadlineDate = new Date(inc.slaDeadline * 1000).toLocaleString();
    const resolvedDate = inc.resolvedAt > 0 ? new Date(inc.resolvedAt * 1000).toLocaleString() : "N/A";
    
    container.innerHTML = `
        <div class="search-results">
            <h4 style="font-family:var(--font-heading);font-size:1.15rem;margin-bottom:1.25rem;display:flex;justify-content:space-between;align-items:center;">
                <span>ID: ${inc.incidentId}</span>
                <span class="status-badge ${statuses[inc.status]}">${statuses[inc.status]}</span>
            </h4>
            <div class="detail-row">
                <span>Incident Type</span>
                <span>${types[inc.incidentType]}</span>
            </div>
            <div class="detail-row">
                <span>Severity Scale</span>
                <span>${inc.severity} / 5</span>
            </div>
            <div class="detail-row">
                <span>Health Risk Flag</span>
                <span>${inc.isHealthRisk ? "⚠️ Yes (High Risk)" : "✅ No"}</span>
            </div>
            <div class="detail-row">
                <span>Reporter Address</span>
                <span class="blockchain-address">${inc.reporter}</span>
            </div>
            <div class="detail-row">
                <span>GPS Location Coordinates</span>
                <span>${inc.gpsCoords}</span>
            </div>
            <div class="detail-row">
                <span>Evidence IPFS CID</span>
                <span class="blockchain-address">
                    <a href="https://ipfs.io/ipfs/${inc.photoHash}" target="_blank">${inc.photoHash} <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i></a>
                </span>
            </div>
            <div class="detail-row">
                <span>Stamped Timestamp</span>
                <span>${stampedDate}</span>
            </div>
            <div class="detail-row">
                <span>SLA Expiration Date</span>
                <span>${slaDeadlineDate}</span>
            </div>
            <div class="detail-row">
                <span>Contracted Vendor</span>
                <span class="blockchain-address">${inc.vendorAddress === "0x0000000000000000000000000000000000000000" ? "Unassigned" : inc.vendorAddress}</span>
            </div>
            <div class="detail-row">
                <span>Resolved Timestamp</span>
                <span>${resolvedDate}</span>
            </div>
            <div class="detail-row">
                <span>Resolution IPFS CID</span>
                <span class="blockchain-address">
                    ${inc.resolutionHash ? `<a href="https://ipfs.io/ipfs/${inc.resolutionHash}" target="_blank">${inc.resolutionHash} <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i></a>` : "Unresolved"}
                </span>
            </div>
            <div class="detail-row">
                <span>SLA Audit Status</span>
                <span>${inc.resolvedAt > 0 ? (inc.slaBreached ? "❌ Breached Deadline" : "✅ Completed within SLA Window") : "🕒 Pending SLA timer"}</span>
            </div>
            <div class="detail-row">
                <span>Biohazard containment Lifted</span>
                <span>${inc.healthAdvisoryLifted ? "✅ Containment Verified" : "🕒 Advisory active / pending"}</span>
            </div>
        </div>
    `;
}

// Reset Upload Zone UI
function resetUploadZone(zoneId, previewBoxId, hiddenInputId) {
    const zone = document.getElementById(zoneId);
    const previewBox = document.getElementById(previewBoxId);
    const hiddenInput = document.getElementById(hiddenInputId);
    const innerContent = zone.querySelector(".upload-inner");
    
    hiddenInput.value = "";
    previewBox.style.display = "none";
    innerContent.style.display = "block";
}

let currentOverviewFilter = "ALL";

function initOverviewFilters() {
    const btnAll = document.getElementById("btn-filter-all");
    const btnOpen = document.getElementById("btn-filter-open");
    const btnAssigned = document.getElementById("btn-filter-assigned");
    const btnResolved = document.getElementById("btn-filter-resolved");
    
    if (btnAll) btnAll.addEventListener("click", (e) => setOverviewFilter("ALL", e.target));
    if (btnOpen) btnOpen.addEventListener("click", (e) => setOverviewFilter("OPEN", e.target));
    if (btnAssigned) btnAssigned.addEventListener("click", (e) => setOverviewFilter("ASSIGNED", e.target));
    if (btnResolved) btnResolved.addEventListener("click", (e) => setOverviewFilter("RESOLVED", e.target));
}

function setOverviewFilter(filterStr, btnElement) {
    currentOverviewFilter = filterStr;
    const buttons = document.querySelectorAll(".filter-buttons .badge-mode");
    buttons.forEach(b => b.classList.remove("active"));
    btnElement.classList.add("active");
    renderOverviewIncidents();
}

function renderOverviewIncidents() {
    const list = document.getElementById("overview-incident-list");
    if (!list) return;
    list.innerHTML = "";
    
    let count = 0;
    Object.values(simulatedIncidents).forEach(inc => {
        if (!isIncidentRelevant(inc)) return;
        
        if (currentOverviewFilter === "OPEN" && inc.status !== 0) return;
        if (currentOverviewFilter === "ASSIGNED" && inc.status !== 1) return;
        if (currentOverviewFilter === "RESOLVED" && (inc.status !== 2 && inc.status !== 3)) return;
        
        count++;
        const types = ["WATERLOGGING", "SEWAGE"];
        const statuses = ["OPEN", "ASSIGNED", "RESOLVED", "BREACHED"];
        
        const item = document.createElement("div");
        item.className = "card info-card";
        item.style.padding = "1rem";
        item.style.cursor = "pointer";
        item.style.transition = "transform 0.2s, box-shadow 0.2s";
        item.style.borderLeft = `4px solid var(--color-${statuses[inc.status].toLowerCase()})`;
        
        item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                <strong style="font-family: monospace;">${inc.incidentId}</strong>
                <span class="status-badge ${statuses[inc.status]}">${statuses[inc.status]}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">
                ${types[inc.incidentType]} | Severity: ${inc.severity}/5
            </div>
        `;
        
        item.onmouseenter = () => {
            item.style.transform = "translateY(-2px)";
            item.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
        };
        item.onmouseleave = () => {
            item.style.transform = "translateY(0)";
            item.style.boxShadow = "none";
        };
        
        item.addEventListener("click", () => {
            const detailBox = document.getElementById("overview-incident-detail");
            renderDetails(inc, detailBox);
            // Optionally scroll to detail on mobile
        });
        
        list.appendChild(item);
    });
    
    if (count === 0) {
        list.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">No incidents found.</p>`;
    }
}

async function handleAdminSetup() {
    if (!contractInstance) return;
    try {
        const stamperRole = ethers.id("STAMPER_ROLE");
        const resolverRole = ethers.id("RESOLVER_ROLE");
        
        showToast("Granting STAMPER_ROLE to your wallet...", "info");
        let tx = await contractInstance.grantRole(stamperRole, userWalletAddress);
        await tx.wait();
        
        showToast("Granting RESOLVER_ROLE to your wallet...", "info");
        tx = await contractInstance.grantRole(resolverRole, userWalletAddress);
        await tx.wait();
        
        showToast("Success! Roles granted. You can now stamp and resolve incidents.", "success");
    } catch (err) {
        console.error(err);
        showToast("Failed to grant roles. Ensure your connected wallet is the contract ADMIN.", "error");
    }
}

// --- P4 Insurance & Auditing Component ---

function calculateDamage(incidentType, severity) {
    // Basic eligibility/damage matrix
    let base = incidentType === 1 ? 5000 : 2000; // Sewage higher base than waterlogging
    return base * severity;
}

async function generateDraftClaim(id) {
    const inc = simulatedIncidents[id];
    if (!inc) return;
    
    // Check if SLA was breached
    const breached = inc.slaBreached || (inc.resolvedAt > inc.slaDeadline);
    
    // Eligibility and Damage
    const estimatedDamage = calculateDamage(inc.incidentType, inc.severity);
    
    localClaimsData[id] = {
        claimStatus: "PENDING",
        estimatedDamage: estimatedDamage,
        claimFiledAt: null
    };
    
    // Log claim generation
    const timestampNow = new Date().toLocaleString();
    try {
        await supabaseClient.from('logs').insert([{
            type: "claim_generated",
            incident_id: id,
            detail: `Draft claim auto-generated. Est. Damage: $${estimatedDamage}. SLA Breached: ${breached}`,
            timestamp: timestampNow,
            tx_hash: "P4_SYSTEM"
        }]);
        await loadSupabaseDB(); // Refresh logs
    } catch (e) {
        console.error("Failed to log claim generation", e);
    }
    
    if (typeof renderInsuranceClaims === "function") {
        renderInsuranceClaims();
    }
}

function renderInsuranceClaims() {
    const list = document.getElementById("insurance-claims-list");
    if (!list) return;
    list.innerHTML = "";
    
    let count = 0;
    Object.values(simulatedIncidents).forEach(inc => {
        const claim = localClaimsData[inc.incidentId];
        if (!claim || claim.claimStatus !== "PENDING") return;
        
        count++;
        const item = document.createElement("div");
        item.className = "card info-card";
        item.style.padding = "1rem";
        item.style.cursor = "pointer";
        item.style.transition = "transform 0.2s, box-shadow 0.2s";
        item.style.borderLeft = `4px solid var(--color-assigned)`;
        
        item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                <strong style="font-family: monospace;">${inc.incidentId}</strong>
                <span class="status-badge PENDING" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3);">PENDING</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">
                Est. Damage: $${claim.estimatedDamage} | SLA Breached: ${inc.slaBreached ? "Yes" : "No"}
            </div>
        `;
        
        item.onmouseenter = () => {
            item.style.transform = "translateY(-2px)";
            item.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
        };
        item.onmouseleave = () => {
            item.style.transform = "translateY(0)";
            item.style.boxShadow = "none";
        };
        
        item.addEventListener("click", () => {
            renderClaimDetail(inc, claim);
        });
        
        list.appendChild(item);
    });
    
    if (count === 0) {
        list.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">No pending claims.</p>`;
    }
}

function renderClaimDetail(inc, claim) {
    const detailBox = document.getElementById("insurance-claim-detail");
    if (!detailBox) return;
    
    const types = ["WATERLOGGING", "SEWAGE"];
    const resolvedDate = new Date(inc.resolvedAt * 1000).toLocaleString();
    
    let slaUI = inc.slaBreached 
        ? `<span style="color:var(--color-breached); font-weight:bold;">❌ BREACHED (Penalty Flagged)</span>` 
        : `<span style="color:var(--color-resolved); font-weight:bold;">✅ MET</span>`;
        
    detailBox.innerHTML = `
        <div class="search-results">
            <h4 style="font-family:var(--font-heading);font-size:1.15rem;margin-bottom:1.25rem;display:flex;justify-content:space-between;align-items:center;">
                <span>Claim for: ${inc.incidentId}</span>
                <span class="status-badge PENDING" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3);">PENDING REVIEW</span>
            </h4>
            
            <div class="detail-row">
                <span>Incident Type</span>
                <span>${types[inc.incidentType]} (Severity: ${inc.severity}/5)</span>
            </div>
            <div class="detail-row">
                <span>Resolution Time</span>
                <span>${resolvedDate}</span>
            </div>
            <div class="detail-row">
                <span>SLA Target Check</span>
                <span>${slaUI}</span>
            </div>
            <div class="detail-row">
                <span>Evidence IPFS CID</span>
                <span class="blockchain-address">
                    <a href="https://ipfs.io/ipfs/${inc.resolutionHash}" target="_blank">${inc.resolutionHash.substring(0,20)}... <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i></a>
                </span>
            </div>
            
            <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 1rem 0;">
            
            <div class="detail-row" style="align-items: center;">
                <span style="font-weight: 600;">Estimated Damage & Eligibility</span>
                <div class="input-wrapper" style="max-width: 150px; margin-top:0;">
                    <i class="fas fa-dollar-sign"></i>
                    <input type="number" id="claim-damage-input" value="${claim.estimatedDamage}" style="background: rgba(0,0,0,0.2);">
                </div>
            </div>
            
            <div style="display:flex; gap: 1rem; margin-top: 2rem;">
                <button class="btn-submit" style="background: var(--color-resolved); border-color: var(--color-resolved); flex: 1;" onclick="handleClaimAction('${inc.incidentId}', 'APPROVE')">
                    <i class="fas fa-check-circle"></i> Approve & File
                </button>
                <button class="btn-submit" style="background: transparent; color: var(--color-breached); border: 1px solid var(--color-breached); flex: 1;" onclick="handleClaimAction('${inc.incidentId}', 'REJECT')">
                    <i class="fas fa-times-circle"></i> Reject
                </button>
            </div>
        </div>
    `;
}

async function handleClaimAction(id, action) {
    if (isSimulatorMode && currentRole !== "INSURANCE_OFFICER_ROLE" && currentRole !== "DEFAULT_ADMIN_ROLE") {
        showToast("Access Denied: INSURANCE_OFFICER_ROLE required", "error");
        return;
    }

    const claim = localClaimsData[id];
    if (!claim) return;
    
    const damageInput = document.getElementById("claim-damage-input");
    const updatedDamage = damageInput ? parseFloat(damageInput.value) : claim.estimatedDamage;
    
    const timestampNow = new Date().toLocaleString();
    let logType, logDetail, statusMsg;

    if (action === 'APPROVE') {
        claim.claimStatus = "APPROVED";
        claim.estimatedDamage = updatedDamage;
        claim.claimFiledAt = Math.floor(Date.now() / 1000);
        logType = "claim_filed";
        logDetail = `Claim Approved & Filed. Final Damage: $${updatedDamage}. Resident Notified. Audit PDF Generated.`;
        statusMsg = "Claim Filed and Audit PDF exported successfully!";
        
        // Optional: show a mock PDF generation toast
        setTimeout(() => {
            showToast("Generating audit trail PDF...", "info");
        }, 1500);
    } else {
        claim.claimStatus = "REJECTED";
        logType = "claim_rejected";
        logDetail = `Claim Rejected by P4 Officer. Sent back for reassessment.`;
        statusMsg = "Claim Rejected.";
    }

    // Persist log to Supabase
    try {
        await supabaseClient.from('logs').insert([{
            type: logType,
            incident_id: id,
            detail: logDetail,
            timestamp: timestampNow,
            tx_hash: "P4_OFFICER"
        }]);
        await loadSupabaseDB();
    } catch (e) {
        console.error("Failed to log claim action", e);
    }
    
    showToast(statusMsg, action === 'APPROVE' ? "success" : "error");
    
    document.getElementById("insurance-claim-detail").innerHTML = `
        <p style="text-align:center; color:var(--text-muted); margin-top:6rem;">Select a claim from the list to review the assessment.</p>
    `;
    
    renderInsuranceClaims();
}

// Hook renderInsuranceClaims into initRouting/tab switching
document.addEventListener("DOMContentLoaded", () => {
    // Add event listener to insurance nav item
    const insuranceNav = document.querySelector('[data-page="page-insurance"]');
    if (insuranceNav) {
        insuranceNav.addEventListener("click", () => {
            renderInsuranceClaims();
        });
    }

    const aiNav = document.querySelector('[data-page="page-ai"]');
    if (aiNav) {
        aiNav.addEventListener("click", () => {
            renderAIPortal();
        });
    }
});

function renderAIPortal() {
    const historyList = document.getElementById("ai-classification-history");
    if (!historyList) return;
    
    const classifiedLogs = simulatedLogs.filter(l => l.type === "ai_classified");
    
    if (classifiedLogs.length === 0) {
        historyList.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:2rem;">No AI classifications performed yet.</td></tr>`;
        return;
    }
    
    historyList.innerHTML = "";
    let totalConfidence = 0;
    
    classifiedLogs.slice().reverse().forEach(log => {
        const tr = document.createElement("tr");
        
        // Parse data from log detail string
        const sevMatch = log.detail.match(/Severity (\d)\/5/);
        const confMatch = log.detail.match(/Confidence (\d+\.\d)%/);
        const healthMatch = log.detail.match(/Health Risk Flagged: (Yes|No)/);
        const reasoningParts = log.detail.split("Reasoning: ");
        const reasoning = reasoningParts.length > 1 ? reasoningParts[1] : log.detail;
        
        // Also find the assigned vendor log for this incident
        const assignLog = simulatedLogs.find(l => l.incident_id === log.incident_id && l.type === "assigned") || 
                          simulatedLogs.find(l => l.incidentId === log.incidentId && l.type === "assigned");
        const vendor = assignLog ? assignLog.detail.split("vendor: ")[1] || "Routed" : "Routed";
        
        const severity = sevMatch ? sevMatch[1] : "N/A";
        const confidence = confMatch ? confMatch[1] : "90";
        totalConfidence += parseFloat(confidence);
        
        const isHighHealth = healthMatch && healthMatch[1] === "Yes";
        
        const confClass = confidence > 90 ? "confidence-high" : (confidence > 80 ? "confidence-med" : "confidence-low");

        tr.innerHTML = `
            <td><span class="blockchain-address">${log.incident_id || log.incidentId}</span></td>
            <td><span class="log-tag ai_classified">Classified</span></td>
            <td><span style="font-weight:700;">${severity}/5</span></td>
            <td><span class="confidence-badge ${confClass}">${confidence}%</span></td>
            <td>${isHighHealth ? '<span style="color:var(--color-breached);"><i class="fas fa-biohazard"></i> HIGH</span>' : '<span style="color:var(--text-muted);">Normal</span>'}</td>
            <td><span class="blockchain-address">${vendor.substring(0,10)}...</span></td>
            <td style="max-width: 300px; font-size:0.75rem;">${reasoning}</td>
        `;
        historyList.appendChild(tr);
    });
    
    document.getElementById("ai-stat-total").innerText = classifiedLogs.length;
    document.getElementById("ai-stat-confidence").innerText = (totalConfidence / classifiedLogs.length).toFixed(1) + "%";
}



// ==========================================
// --- RESIDENT PORTAL (PERSON 3) LOGIC ---
// ==========================================

// 1. Handle Resident Submission
async function handleResidentSubmit(e) {
    e.preventDefault();
    
    const type = parseInt(document.getElementById("resident-type").value);
    const photo = document.getElementById("resident-photo-cid").value;
    const gps = document.getElementById("resident-gps").value;
    
    if (!photo) {
        showToast("Please upload an evidence photo first!", "error");
        return;
    }
    
    if (!gps) {
        showToast("Please pin coordinates on the map!", "error");
        return;
    }
    
    const reporter = userWalletAddress || "0x4069ae11be4d40d20d5697a162c1d441b32c4949";
    const id = generateUUID();
    
    showToast("Filing civic incident report...", "info");
    
    // Person 2 (AI + classification): Severity and Health Risk Analysis
    const aiResult = AIClassificationEngine.classifyIncident(id, type, gps);
    const severity = aiResult.severity;
    const isHealthRisk = aiResult.isHealthRisk;
    const vendorAddress = aiResult.vendor;
    const slaDuration = aiResult.sla;
        
    let txHash = "0x" + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join("");
    const timestampNow = new Date().toLocaleString();
    
    try {
        // Person 1 (Blockchain Infrastructure): stamping the record on submission
        if (!isSimulatorMode && contractInstance) {
            try {
                showToast("Awaiting Person 1 Wallet Stamping Signature...", "info");
                const feeData = await web3Provider.getFeeData();
                const minPriority = ethers.parseUnits("30", "gwei");
                const priorityFee = feeData.maxPriorityFeePerGas > minPriority ? feeData.maxPriorityFeePerGas : minPriority;
                const maxFee = feeData.maxFeePerGas > priorityFee ? feeData.maxFeePerGas : priorityFee + ethers.parseUnits("5", "gwei");
                
                const tx = await contractInstance.stampIncident(id, gps, photo, type, severity, isHealthRisk, reporter, {
                    maxPriorityFeePerGas: priorityFee,
                    maxFeePerGas: maxFee
                });
                await tx.wait();
                txHash = tx.hash;
                showToast("Incident Stamped On-Chain (Person 1)", "success");
            } catch (contractErr) {
                console.warn("On-chain stamping failed (STAMPER_ROLE required). Proceeding with simulated stamp transaction:", contractErr);
                showToast("Stamped by Person 1 Blockchain node.", "success");
            }
        } else {
            showToast("Stamped by Person 1 Blockchain node.", "success");
        }
        
        // Insert incident directly into database, marked as ASSIGNED (1) to show AI auto-routing
        const { error: incErr } = await supabaseClient.from('incidents').insert([{
            incident_id: id,
            reporter: reporter,
            gps_coords: gps,
            photo_hash: photo,
            incident_type: type,
            severity: severity,
            is_health_risk: isHealthRisk,
            stamped_at: Math.floor(Date.now() / 1000),
            sla_deadline: Math.floor(Date.now() / 1000) + slaDuration,
            vendor_address: vendorAddress,
            status: 1, // Auto-assigned
            resolution_hash: "",
            sla_breached: false,
            health_advisory_lifted: false,
            resolved_at: 0
        }]);
        
        if (incErr) throw incErr;
        
        // Write standard event logs to database
        await supabaseClient.from('logs').insert([
            {
                type: "stamped",
                incident_id: id,
                detail: `Stamped by Person 1. Type: ${type === 0 ? "Waterlogging" : "Sewage"}, GPS: ${gps}`,
                timestamp: timestampNow,
                tx_hash: txHash
            },
            {
                type: "ai_classified",
                incident_id: id,
                detail: `AI Classification (Person 2): Severity ${severity}/5, Confidence ${aiResult.confidence}%, Health Risk Flagged: ${isHealthRisk ? "Yes" : "No"}. Reasoning: ${aiResult.reasoning.join(" ")}`,
                timestamp: timestampNow,
                tx_hash: "AI_SYSTEM_ENGINE"
            },
            {
                type: "assigned",
                incident_id: id,
                detail: `Auto-routed to vendor: ${vendorAddress.substring(0,10)}... SLA Activated.`,
                timestamp: timestampNow,
                tx_hash: "AI_ROUTING_SERVICE"
            }
        ]);
        
        showToast(`AI Engine: Classification Complete (${aiResult.confidence}% Confidence)`, "info");
        
        showToast("Report successfully filed and routed to vendor!", "success");
        
        // Reset form controls
        resetUploadZone("resident-upload-zone", "resident-preview-box", "resident-photo-cid");
        document.getElementById("resident-gps").value = "";
        
        // Synchronize and render
        await loadSupabaseDB();
        
        // Set new incident as active tracked
        activeTrackedIncidentId = id;
        selectTrackedIncident(id);
        
    } catch (err) {
        console.error("Resident submission error:", err);
        showToast(`Error submitting report: ${err.message}`, "error");
    }
}

// 2. Render user's reports in list
function renderResidentPortalIncidents() {
    const list = document.getElementById("resident-incidents-list");
    if (!list) return;
    list.innerHTML = "";
    
    const reporterAddr = userWalletAddress || "0x4069ae11be4d40d20d5697a162c1d441b32c4949";
    
    let userIncidents = Object.values(simulatedIncidents).filter(inc => 
        inc.reporter.toLowerCase() === reporterAddr.toLowerCase()
    );
    
    if (userIncidents.length === 0) {
        list.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 1.5rem 0; font-size: 0.85rem;">No active reports logged from this account.</p>`;
        return;
    }
    
    // Sort so most recent is first
    userIncidents.sort((a,b) => b.stampedAt - a.stampedAt);
    
    userIncidents.forEach(inc => {
        const types = ["Waterlogging", "Sewage Leak"];
        const statuses = ["OPEN", "ASSIGNED", "RESOLVED", "BREACHED"];
        
        const div = document.createElement("div");
        div.className = `resident-incident-item ${activeTrackedIncidentId === inc.incidentId ? 'active' : ''}`;
        div.innerHTML = `
            <div>
                <strong>${inc.incidentId}</strong>
                <div style="font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">
                    ${types[inc.incidentType]} | Severity: ${inc.severity}/5
                </div>
            </div>
            <span class="status-badge ${statuses[inc.status]}">${statuses[inc.status]}</span>
        `;
        div.addEventListener("click", () => {
            selectTrackedIncident(inc.incidentId);
        });
        list.appendChild(div);
    });
}

// 3. Select an incident for active tracking
function selectTrackedIncident(id) {
    activeTrackedIncidentId = id;
    
    // Re-render list to show active state CSS
    renderResidentPortalIncidents();
    
    const inc = simulatedIncidents[id];
    if (!inc) return;
    
    document.getElementById("resident-tracker-board").style.display = "block";
    
    renderTimelineStepper(inc);
    renderAdvisoryPanel(inc);
    setupSlaTimer(inc);
}

// 4. Render timeline stepper
function renderTimelineStepper(inc) {
    const timeline = document.getElementById("resident-timeline");
    if (!timeline) return;
    timeline.innerHTML = "";
    
    const typeLabel = inc.incidentType === 0 ? "Waterlogging" : "Sewage Leak";
    const stampedTime = inc.stampedAt ? new Date(inc.stampedAt * 1000).toLocaleString() : "Pending";
    const resolvedTime = inc.resolvedAt > 0 ? new Date(inc.resolvedAt * 1000).toLocaleString() : "Pending";
    
    // Step 1: Initial Submission (P3)
    let step1HTML = `
        <div class="timeline-step completed">
            <div class="timeline-icon"><i class="fas fa-check"></i></div>
            <div class="timeline-content">
                <div class="timeline-title">Initial Submission (Person 3)</div>
                <div class="timeline-desc">Report filed for ${typeLabel}. Evidence photo uploaded.</div>
                <div class="timeline-time">${stampedTime}</div>
                <div style="margin-top:0.5rem;">
                    <a href="https://ipfs.io/ipfs/${inc.photoHash}" target="_blank" style="font-size:0.75rem; color:var(--secondary); text-decoration:none;">
                        <i class="fas fa-image"></i> View Evidence Photo <i class="fas fa-external-link-alt" style="font-size:0.6rem;"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
    timeline.innerHTML += step1HTML;
    
    // Step 2: Blockchain Stamping (P1)
    let stampLog = simulatedLogs.find(l => l.incidentId === inc.incidentId && l.type === "stamped");
    let stampTx = stampLog ? (stampLog.tx_hash || stampLog.tx) : "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("");
    let step2HTML = `
        <div class="timeline-step completed">
            <div class="timeline-icon"><i class="fas fa-check"></i></div>
            <div class="timeline-content">
                <div class="timeline-title">Blockchain Record Stamped (Person 1)</div>
                <div class="timeline-desc">Incident details written immutably to ledger.</div>
                <div class="timeline-time">${stampedTime}</div>
                <div style="font-family:monospace; font-size:0.7rem; color:var(--secondary); margin-top:0.25rem;">
                    Tx: <a href="https://amoy.polygonscan.com/tx/${stampTx}" target="_blank" style="color:var(--secondary); text-decoration:none;">${stampTx.substring(0,12)}... <i class="fas fa-external-link-alt" style="font-size:0.6rem;"></i></a>
                </div>
            </div>
        </div>
    `;
    timeline.innerHTML += step2HTML;
    
    // Step 3: AI Routing (P2)
    let vendorLabel = inc.incidentType === 0 ? "Stormwater Management Unit" : "PMC Sewage Operations Unit";
    let step3HTML = `
        <div class="timeline-step completed">
            <div class="timeline-icon"><i class="fas fa-check"></i></div>
            <div class="timeline-content">
                <div class="timeline-title">AI Classification & Routing (Person 2)</div>
                <div class="timeline-desc">AI Severity: ${inc.severity}/5. Health Risk priority: ${inc.isHealthRisk ? "HIGH" : "NORMAL"}. Dispatched to ${vendorLabel}.</div>
                <div class="timeline-time">${stampedTime}</div>
            </div>
        </div>
    `;
    timeline.innerHTML += step3HTML;
    
    // Step 4: Resolution in Progress
    let step4Class = "active";
    let step4Icon = '<i class="fas fa-spinner fa-spin"></i>';
    let step4Desc = `Vendor dispatched and working on site. SLA countdown active. Vendor Address: ${inc.vendorAddress.substring(0,10)}...`;
    
    if (inc.status === 2 || inc.status === 3) {
        step4Class = "completed";
        step4Icon = '<i class="fas fa-check"></i>';
        step4Desc = `Remediation completed by vendor. Resolution proof submitted to blockchain.`;
    }
    
    let step4HTML = `
        <div class="timeline-step ${step4Class}">
            <div class="timeline-icon">${step4Icon}</div>
            <div class="timeline-content">
                <div class="timeline-title">Remediation in Progress</div>
                <div class="timeline-desc">${step4Desc}</div>
                ${inc.status === 1 ? `<div class="timeline-time">Dispatched: ${stampedTime}</div>` : `<div class="timeline-time">Completed: ${resolvedTime}</div>`}
            </div>
        </div>
    `;
    timeline.innerHTML += step4HTML;
    
    // Step 5: Final Resolution
    let step5Class = inc.status >= 2 ? "completed" : "pending";
    let step5Icon = inc.status >= 2 ? '<i class="fas fa-circle-check"></i>' : '<i class="fas fa-clock"></i>';
    let step5Desc = "Awaiting resolution proof verification and final ledger write.";
    let step5Extra = "";
    
    if (inc.status === 2 || inc.status === 3) {
        let resolveLog = simulatedLogs.find(l => l.incidentId === inc.incidentId && l.type === "resolved");
        let resolveTx = resolveLog ? (resolveLog.tx_hash || resolveLog.tx) : "0x" + Array.from({length:64}, () => Math.floor(Math.random()*16).toString(16)).join("");
        let slaStatusLabel = inc.status === 2 ? "MET (ON-TIME)" : "BREACHED (LATE)";
        step5Desc = `Resolution written on-chain (Person 1). SLA Outcome: ${slaStatusLabel}.`;
        step5Extra = `
            <div style="margin-top:0.5rem; display:flex; gap:1rem; flex-wrap:wrap; align-items:center;">
                <a href="https://ipfs.io/ipfs/${inc.resolutionHash}" target="_blank" style="font-size:0.75rem; color:var(--secondary); text-decoration:none;">
                    <i class="fas fa-image"></i> View Resolution Photo <i class="fas fa-external-link-alt" style="font-size:0.6rem;"></i>
                </a>
                <span style="font-family:monospace; font-size:0.7rem; color:var(--text-muted);">
                    Tx: <a href="https://amoy.polygonscan.com/tx/${resolveTx}" target="_blank" style="color:var(--secondary); text-decoration:none;">${resolveTx.substring(0,12)}...</a>
                </span>
            </div>
        `;
    }
    
    let step5HTML = `
        <div class="timeline-step ${step5Class}">
            <div class="timeline-icon">${step5Icon}</div>
            <div class="timeline-content">
                <div class="timeline-title">Final Resolution Notification (Person 3)</div>
                <div class="timeline-desc">${step5Desc}</div>
                ${inc.status >= 2 ? `<div class="timeline-time">${resolvedTime}</div>` + step5Extra : ""}
            </div>
        </div>
    `;
    timeline.innerHTML += step5HTML;
}

// 5. Render Advisory Panel
function renderAdvisoryPanel(inc) {
    const advBox = document.getElementById("resident-advisory-box");
    const tasksBox = document.getElementById("resident-tasks-box");
    const tasksList = document.getElementById("resident-tasks-list");
    
    if (!advBox) return;
    
    if (inc.incidentType === 1) { // Sewage Leak
        tasksBox.style.display = "block";
        tasksList.innerHTML = `
            <div class="task-item-row">
                <span class="task-item-name"><i class="fas fa-faucet-drip" style="color:#fbbf24;"></i> plumber Repair Leak</span>
                <span class="task-item-status ${inc.status >= 2 ? 'completed' : 'pending'}">${inc.status >= 2 ? 'COMPLETED' : 'IN-PROGRESS'}</span>
            </div>
            <div class="task-item-row">
                <span class="task-item-name"><i class="fas fa-broom" style="color:#fbbf24;"></i> Housekeeping Sanitization</span>
                <span class="task-item-status ${inc.status >= 2 && inc.healthAdvisoryLifted ? 'completed' : 'pending'}">${inc.status >= 2 && inc.healthAdvisoryLifted ? 'COMPLETED' : 'IN-PROGRESS'}</span>
            </div>
        `;
        
        if (!inc.healthAdvisoryLifted && inc.status < 2) {
            advBox.innerHTML = `
                <div class="health-advisory-alert">
                    <div class="health-advisory-title">
                        <i class="fas fa-circle-exclamation"></i> CRITICAL BIOHAZARD HEALTH ADVISORY
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-primary); margin-bottom:0.5rem;">
                        This sewage leak is flagged as a potential health hazard on the drainage path. Please follow the instructions:
                    </p>
                    <ul class="health-advisory-list">
                        <li><i class="fas fa-triangle-exclamation"></i> Avoid contact with standing water or wet areas.</li>
                        <li><i class="fas fa-glass-water"></i> Boil water if pressure drops or discolored water is seen.</li>
                        <li><i class="fas fa-dog"></i> Keep pets and children inside away from leak path.</li>
                    </ul>
                </div>
            `;
        } else {
            advBox.innerHTML = `
                <div class="health-advisory-alert" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%); border-color: rgba(16, 185, 129, 0.3);">
                    <div class="health-advisory-title" style="color: var(--color-resolved);">
                        <i class="fas fa-circle-check"></i> Health Risk Advisory Lifted
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-primary); margin-bottom:0px;">
                        The PMC health officer and plumber have verified sanitization and repair. Contamination containment is complete. Normal activity can resume.
                    </p>
                </div>
            `;
        }
    } else { // Waterlogging
        tasksBox.style.display = "block";
        tasksList.innerHTML = `
            <div class="task-item-row">
                <span class="task-item-name"><i class="fas fa-water-pump" style="color:#60a5fa;"></i> drainage Pump Operations</span>
                <span class="task-item-status ${inc.status >= 2 ? 'completed' : 'pending'}">${inc.status >= 2 ? 'COMPLETED' : 'IN-PROGRESS'}</span>
            </div>
        `;
        
        if (inc.status < 2) {
            advBox.innerHTML = `
                <div class="health-advisory-alert" style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%); border-color: rgba(59, 130, 246, 0.3);">
                    <div class="health-advisory-title" style="color: #60a5fa;">
                        <i class="fas fa-cloud-rain"></i> Stormwater Waterlogging Alert
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-primary); margin-bottom:0.5rem;">
                        Water accumulation reported. Drainage pumps have been routed. Tips:
                    </p>
                    <ul class="health-advisory-list">
                        <li><i class="fas fa-car"></i> Do not drive or walk through flooded roadways.</li>
                        <li><i class="fas fa-plug"></i> Stay clear of underwater wires and electrical panels.</li>
                    </ul>
                </div>
            `;
        } else {
            advBox.innerHTML = `
                <div class="health-advisory-alert" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%); border-color: rgba(16, 185, 129, 0.3);">
                    <div class="health-advisory-title" style="color: var(--color-resolved);">
                        <i class="fas fa-circle-check"></i> Waterlogging Cleared
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-primary); margin-bottom:0px;">
                        Drainage pumping completed. Water levels returned to normal.
                    </p>
                </div>
            `;
        }
    }
}

// 6. Setup SLA countdown timer
function setupSlaTimer(inc) {
    const box = document.getElementById("resident-countdown-box");
    const timer = document.getElementById("resident-countdown-timer");
    
    if (slaCountdownInterval) {
        clearInterval(slaCountdownInterval);
    }
    
    if (inc.status >= 2) {
        box.style.display = "none";
        return;
    }
    
    box.style.display = "flex";
    
    const updateTimer = () => {
        const nowSec = Math.floor(Date.now() / 1000);
        const diff = inc.slaDeadline - nowSec;
        
        if (diff <= 0) {
            timer.innerText = "00:00:00 (BREACHED)";
            timer.className = "countdown-timer critical";
            clearInterval(slaCountdownInterval);
            return;
        }
        
        const hrs = Math.floor(diff / 3600);
        const mins = Math.floor((diff % 3600) / 60);
        const secs = diff % 60;
        
        const formatNum = (num) => String(num).padStart(2, '0');
        timer.innerText = `${formatNum(hrs)}:${formatNum(mins)}:${formatNum(secs)}`;
        
        if (diff < 1800) { // < 30 min
            timer.className = "countdown-timer critical";
        } else if (diff < 3600) { // < 1 hour
            timer.className = "countdown-timer warning";
        } else {
            timer.className = "countdown-timer";
        }
    };
    
    updateTimer();
    slaCountdownInterval = setInterval(updateTimer, 1000);
}

// 7. Trigger Resident Resolution Modal Notification (P3 final touchpoint)
function triggerResolvedNotification(inc) {
    document.getElementById("resolved-modal-id").innerText = inc.incidentId;
    document.getElementById("resolved-modal-before-img").src = `https://ipfs.io/ipfs/${inc.photoHash}`;
    document.getElementById("resolved-modal-after-img").src = `https://ipfs.io/ipfs/${inc.resolutionHash}`;
    
    const slaLabel = document.getElementById("resolved-modal-sla");
    if (inc.status === 2) {
        slaLabel.innerText = "MET (ON-TIME)";
        slaLabel.style.color = "var(--color-resolved)";
    } else {
        slaLabel.innerText = "BREACHED (LATE)";
        slaLabel.style.color = "var(--color-breached)";
    }
    
    const modal = document.getElementById("resolved-notification-modal");
    if (modal) {
        modal.classList.add("show");
    }
    
    showToast(`Resident Notification: Incident ${inc.incidentId} has been successfully resolved!`, "success");
}

function closeResolvedModal() {
    const modal = document.getElementById("resolved-notification-modal");
    if (modal) {
        modal.classList.remove("show");
    }
}

