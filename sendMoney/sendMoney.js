// Lógica para transferencia de dinero
$(document).ready(function () {
    const sessionJSON = localStorage.getItem("alkeWallet_session");

    if (!sessionJSON) {
        alert("No hay datos de sesion");
        window.location.href = "../Login/index.html";
        return;
    }

    const session = JSON.parse(sessionJSON);

    function updateSaldoDisplay() {
        const saldo = session.saldo !== undefined ? session.saldo : 0;
        $("#saldoDisplay").text(`$${saldo.toLocaleString()}`);
    }

    // Mostrar saldo inicial
    updateSaldoDisplay();

    $("#btnTransferir").on("click", function (e) {
        e.preventDefault();

        const usuarioDestino = $("#transferTo").val().trim();
        const monto = parseFloat($("#transferAmount").val());

        if (usuarioDestino === "") {
            alert("Debe ingresar el usuario al que desea transferir");
            return;
        }

        if (isNaN(monto) || monto <= 0) {
            alert("Debe ingresar un monto mayor a 0");
            return;
        }

        session.saldo = parseFloat(session.saldo) || 0;

        if (monto > session.saldo) {
            alert("Saldo insuficiente");
            return;
        }

        session.saldo -= monto;

        if (!session.historial) {
            session.historial = [];
        }

        session.historial.push(`Transferencia de $${monto} a ${usuarioDestino}`);

        localStorage.setItem("alkeWallet_session", JSON.stringify(session));

        $("#msg").text("Transferencia realizada correctamente");
        $("#transferAmount").val("");
        $("#transferTo").val("");

        // Actualizar el saldo visible
        updateSaldoDisplay();
    });

    $("#btnVolver").on("click", function (e) {
        e.preventDefault();
        window.location.href = "../Menu/menu.html";
    });
});