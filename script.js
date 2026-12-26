const games = {
    ml: {
        name: "Mobile Legends",
        server: true,
        items: [
            ["86 Diamonds", 20000],
            ["172 Diamonds", 39000],
            ["257 Diamonds", 58000],
            ["344 Diamonds", 77000],
            ["706 Diamonds", 155000],
            ["1412 Diamonds", 305000]
        ]
    },

    ff: {
        name: "Free Fire",
        server: false,
        items: [
            ["70 Diamonds", 10000],
            ["140 Diamonds", 20000],
            ["355 Diamonds", 50000],
            ["720 Diamonds", 100000],
            ["1450 Diamonds", 200000],
            ["2180 Diamonds", 300000]
        ]
    },

    pubg: {
        name: "PUBG Mobile",
        server: false,
        items: [
            ["60 UC", 15000],
            ["325 UC", 75000],
            ["660 UC", 150000],
            ["1800 UC", 375000],
            ["3850 UC", 750000],
            ["8100 UC", 1500000]
        ]
    },

    gi: {
        name: "Genshin Impact",
        server: false,
        items: [
            ["60 Crystals", 16000],
            ["300 + 30 Crystals", 79000],
            ["980 + 110 Crystals", 249000],
            ["1980 + 260 Crystals", 479000],
            ["3280 + 600 Crystals", 799000],
            ["6480 + 1600 Crystals", 1599000]
        ]
    }
};

let currentGame = "ml";
let selectedItem = null;

function formatPrice(price) {
    return "Rp" + price.toLocaleString("id-ID");
}

// NAVIGASI HALAMAN

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(page).classList.remove("hidden");

    window.scrollTo(0, 0);
}

// PILIH GAME

function chooseGame(id) {
    showPage("topup");

    document.getElementById("gameSelect").value = id;

    changeGame();
}

// GANTI GAME

function changeGame() {
    currentGame = document.getElementById("gameSelect").value;

    const game = games[currentGame];

    selectedItem = null;

    document.getElementById("userId").value = "";
    document.getElementById("serverId").value = "";

    document.getElementById("serverBox").style.display =
        game.server ? "block" : "none";

    document.getElementById("sumGame").textContent = game.name;
    document.getElementById("sumNominal").textContent = "-";
    document.getElementById("sumUser").textContent = "-";
    document.getElementById("sumPrice").textContent = "Rp0";
    document.getElementById("message").textContent = "";

    const list = document.getElementById("nominalList");

    list.innerHTML = "";

    game.items.forEach(item => {
        const button = document.createElement("button");

        button.className = "nominal";

        button.innerHTML =
            item[0] + "<br>" + formatPrice(item[1]);

        button.onclick = function() {
            selectedItem = item;

            document.querySelectorAll(".nominal").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            document.getElementById("sumNominal").textContent =
                item[0];

            document.getElementById("sumPrice").textContent =
                formatPrice(item[1]);
        };

        list.appendChild(button);
    });
}

// USER ID

document.getElementById("userId").addEventListener("input", function() {
    document.getElementById("sumUser").textContent =
        this.value || "-";
});

// PEMBAYARAN

document.getElementById("payment").addEventListener("change", function() {
    document.getElementById("sumPayment").textContent =
        this.value;
});

// KONFIRMASI PESANAN

function createOrder() {
    const userId = document.getElementById("userId").value.trim();
    const serverId = document.getElementById("serverId").value.trim();
    const payment = document.getElementById("payment").value;
    const game = games[currentGame];
    const message = document.getElementById("message");

    if (!userId) {
        message.textContent = "Masukkan User ID terlebih dahulu!";
        return;
    }

    if (game.server && !serverId) {
        message.textContent = "Masukkan Server ID terlebih dahulu!";
        return;
    }

    if (!selectedItem) {
        message.textContent = "Pilih nominal top up terlebih dahulu!";
        return;
    }

    message.textContent =
        "✓ Pesanan DEMO berhasil dibuat: " +
        game.name + " - " +
        selectedItem[0] + " - " +
        formatPrice(selectedItem[1]) +
        " - " + payment +
        ". Belum ada pembayaran sungguhan.";
}

// FORM KONTAK

document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value;

    document.getElementById("contactNotice").textContent =
        "Terima kasih " + name +
        "! Formulir demo berhasil diisi.";

    this.reset();
});

// HALAMAN AWAL

showPage("home");
changeGame();