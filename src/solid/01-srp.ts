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

// Paso 4: UserBloc recibe dependencias por inyección en el constructor
class UserBloc {

    private userService: UserService;
    private mailer: Mailer;
    private subscriptionBloc: SubscriptionBloc;

    constructor(
        userService: UserService,
        mailer: Mailer,
        subscriptionBloc: SubscriptionBloc
    ) {
        this.userService = userService;
        this.mailer = mailer;
        this.subscriptionBloc = subscriptionBloc;
    }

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

const userBloc = new UserBloc(
    new UserService(),
    new Mailer(),
    new SubscriptionBloc()
);

userBloc.loadUser(10);
userBloc.saveUser({ id: 10, name: 'Fernando' });
userBloc.notifyUser();
userBloc.onAddSubscription(1234);
