// Lógica del tablero principal y manejo de sesión
$(document).ready(
    function () {

        renderizar();

    }

);

function renderizar() {
    const session = JSON.parse(localStorage.getItem("alkeWallet_session"));

    if (!session || !session.isAuth) {
        window.location.href = "../Login/index.html";
        return;
    }

    $("#nombreDisplay").text(session.usuario);

    const saldo = session.saldo !== undefined ? session.saldo : 0;
    $("#saldoDisplay").text(`$${saldo.toLocaleString()}`);

    const tabla = $("#historialDisplay");
    if (session.historial.length == 0) {
        tabla.append("<tr><td colspan='4'>No hay movimientos</td></tr>")
    }
    else {
        session.historial.forEach(function (movimiento) {
            tabla.append("<tr><td colspan='4'>" + movimiento + "</td></tr>");
        });
    }

    $("#btnHistorial").on("click", function () {
        window.location.href = "../Transactions/transactions.html";
    });

    $("#btnDepositar").on("click", function () {
        window.location.href = "../Deposit/deposit.html";
    });

    $("#btnRetirar").on("click", function () {
        window.location.href = "../Retire/retire.html";
    });

    $("#btnTransferir").on("click", function () {
        window.location.href = "../SendMoney/sendMoney.html";
    });

    $("#btnLogout").on("click", function () {
        localStorage.removeItem("alkeWallet_session");
        window.location.href = "../Login/index.html";
    });


}       
