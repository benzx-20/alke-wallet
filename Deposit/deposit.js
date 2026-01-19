// Manejar lógica de depósito y gestión de sesión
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

    $("#btnDepositar").on("click", function (e) {
        e.preventDefault();

        const monto = parseFloat($("#depositAmount").val());

        if (isNaN(monto) || monto <= 0) {
            alert("Debe ingresar un monto mayor a 0");
            return;
        }

        session.saldo = parseFloat(session.saldo) || 0;
        session.saldo += monto;

        if (!session.historial) {
            session.historial = [];
        }

        session.historial.push(`Deposito de $${monto}`);

        localStorage.setItem("alkeWallet_session", JSON.stringify(session));

        $("#msg").text("Deposito realizado correctamente");
        $("#depositAmount").val("");

        // Actualizar el saldo visible
        updateSaldoDisplay();
    });

    $("#btnVolver").on("click", function (e) {
        e.preventDefault();
        window.location.href = "../Menu/menu.html";
    });
});