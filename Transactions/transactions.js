// Cargar y mostrar historial de transacciones
$(document).ready(function () {
    const session = JSON.parse(localStorage.getItem("alkeWallet_session"));

    if (!session || !session.isAuth) {
        window.location.href = "../Login/index.html";
        return;
    }

    const $lista = $("#listaHistorial");

    if (session.historial && session.historial.length > 0) {
        session.historial.forEach(function (movimiento) {
            const item = `<li class="list-group-item">${movimiento}</li>`;
            $lista.append(item);
        });
    } else {
        $lista.append('<li class="list-group-item text-muted text-center">No hay movimientos registrados.</li>');
    }

    $("#btnVolver").on("click", function (e) {
        e.preventDefault();
        window.location.href = "../Menu/menu.html";
    });
});
