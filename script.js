function getFarmers() {
    return JSON.parse(localStorage.getItem("farmers")) || [];
}

function saveFarmers(farmers) {
    localStorage.setItem("farmers", JSON.stringify(farmers));
}

// REGISTER
function registerFarmer() {
    const farmers = getFarmers();

    const newFarmer = {
        name: regName.value,
        product: regProduct.value,
        location: regLocation.value,
        contact: regContact.value,
        email: regEmail.value,
        password: regPassword.value
    };

    farmers.push(newFarmer);
    saveFarmers(farmers);

    alert("Registration Successful!");
    window.location.href = "login.html";
}

// LOGIN
function loginFarmer() {
    const farmers = getFarmers();

    const user = farmers.find(f =>
        f.email === loginEmail.value &&
        f.password === loginPassword.value
    );

    if(user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login credentials.");
    }
}

// LOAD DASHBOARD
function loadDashboard() {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if(!user) {
        window.location.href = "login.html";
    } else {
        document.getElementById("welcome").innerText =
            "Welcome, " + user.name;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// SEARCH
function searchFarmers() {
    const farmers = getFarmers();
    const input = searchInput.value.toLowerCase();
    results.innerHTML = "";

    const filtered = farmers.filter(f =>
        f.product.toLowerCase().includes(input)
    );

    if(filtered.length === 0) {
        results.innerHTML = "<p>No farmers found.</p>";
        return;
    }

    filtered.forEach(farmer => {
        results.innerHTML += `
            <div class="card">
                <h3>${farmer.name}</h3>
                <p><strong>Product:</strong> ${farmer.product}</p>
                <p><strong>Location:</strong> ${farmer.location}</p>
                <p><strong>Contact:</strong> ${farmer.contact}</p>
            </div>
        `;
    });
}