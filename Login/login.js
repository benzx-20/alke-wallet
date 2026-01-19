$(document).ready(function () {
    // Validación de formulario y login
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        if ($('#txtUser').val() == "benja" && $('#txtPassword').val() == "1234") {

            const session = {
                usuario: "benjamin",
                saldo: 25000,
                historial: [],
                isAdmin: true,
                isAuth: true
            };

            //guarda info local en el navegador
            localStorage.setItem('alkeWallet_session', JSON.stringify(session));
            setTimeout(() => { window.location.href = '../Menu/menu.html' }, 100);
            //setTimeout(() => Establece un retraso de 100ms.

        } else {
            alert('Usuario o contraseña incorrectos');
        }
    });
});