interface User {
    id: number;
    name: string;
}

class UserService {

    loadUser( id: number ) {
        // Simula la carga de un usuario
        console.log('Cargando usuario con id:', id);
    }

    saveUser( user: User ) {
        // Simula el guardado en base de datos
        console.log('Guardando en base de datos:', user );
    }

}

// Paso 3: Mailer delega el envío de correos
class Mailer {

    sendEmail() {
        // Simula el envío de correo
        console.log('Enviando correo a los usuarios');
    }

}

class SubscriptionBloc {

    onAddSubscription( subscriptionId: number ) {
        // Simula la gestión de suscripciones
        console.log('Agregando suscripción:', subscriptionId );
    }

}

class UserBloc {

    private userService = new UserService();
    private mailer = new Mailer();
    private subscriptionBloc = new SubscriptionBloc();

    loadUser( id: number ) {
        this.userService.loadUser( id );
    }

    saveUser( user: User ) {
        this.userService.saveUser( user );
    }

    notifyUser() {
        this.mailer.sendEmail();
    }

    onAddSubscription( subscriptionId: number ) {
        this.subscriptionBloc.onAddSubscription( subscriptionId );
    }

}

const userBloc = new UserBloc();

userBloc.loadUser(10);
userBloc.saveUser({ id: 10, name: 'Fernando' });
userBloc.notifyUser();
userBloc.onAddSubscription(1234);
