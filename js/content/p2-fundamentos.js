/* ============================================================
   P2 · Apunte de FUNDAMENTOS — para entender, no para repasar
   Sección 1: Bases
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-fundamentos",
    title: "📖 Fundamentos (para entender)",
    tag: "📖",
    group: "Parcial 2 (práctica)",
    resumen: "Lo básico explicado desde cero, con analogías de la vida real",
    keywords: ["fundamentos", "basico", "entender", "cliente servidor", "ip", "puerto", "dns", "http", "https", "request", "response", "api", "rest", "codigos de estado", "analogia"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Apunte de fundamentos</div>
          <h1>Lo básico, explicado de verdad</h1>
          <p class="lead">Esto <b>no</b> es un resumen para repasar: es para <b>entender cómo funciona cada cosa</b>. Si ya sabés el tema, salteátelo. Si leíste el resumen técnico y no entendiste nada, empezá por acá.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">🖨️ Para imprimir</div>
          <p>Este apunte se imprime con el mismo botón de siempre.</p>
          <button class="btn js-print" type="button">🖨️ Imprimir el apunte de fundamentos</button>
        </div>

        <div class="callout warn">
          <div class="callout-title">⚠️ Borrador — sección 1 de 9</div>
          <p>Está sólo la <b>sección 1 (Bases)</b>, para revisar el nivel antes de escribir el resto. Faltan:
          escalar · velocidad · comunicación · estructura · clientes · seguridad · observabilidad · atributos de
          calidad · y las preguntas de autoevaluación.</p>
        </div>

        <h1>Sección 1 · Bases</h1>
        <p class="mini"><b>Nota sobre el orden:</b> puse <b>puerto</b> justo después de <b>IP</b>, antes que DNS,
        porque la analogía es la misma (dirección y departamento) y así no hay que volver atrás.</p>

        <h2>Cliente y servidor</h2>
        <p><b>Qué es:</b> uno pide y el otro responde.</p>
        <p><b>Ejemplo:</b> un restaurante. Vos sos el <b>cliente</b>: pedís milanesa. La <b>cocina</b> es el servidor:
        recibe el pedido, lo prepara y te lo manda. Vos no entrás a la cocina ni sabés cómo la hacen; sólo pedís y
        recibís. El <b>mozo</b> es la red: lleva el pedido y trae el plato.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El cliente <b>pide</b> algo concreto ("dame los datos del envío 1042").</li>
          <li>El pedido <b>viaja</b> por la red hasta el servidor.</li>
          <li>El servidor <b>trabaja</b>: busca en su base de datos, calcula lo que haga falta.</li>
          <li>El servidor <b>devuelve</b> una respuesta.</li>
          <li>El cliente <b>muestra</b> esa respuesta en pantalla.</li>
        </ol>
        <p><b>Pros:</b></p>
        <ul>
          <li>El cliente no necesita tener los datos ni la lógica: puede ser un celular barato <i>(usabilidad)</i>.</li>
          <li>Si cambiás algo en el servidor, <b>todos</b> los clientes lo ven al instante, sin actualizar nada <i>(mantenibilidad)</i>.</li>
          <li>Muchos clientes distintos (web, celular, otra empresa) pueden usar <b>el mismo</b> servidor <i>(interoperabilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Sin red no hay sistema.</b> Se mitiga con modo offline en el cliente, que guarda lo que hiciste y lo manda cuando vuelve la conexión.</li>
          <li>Si el servidor se cae, <b>se caen todos</b>. Se mitiga teniendo varios servidores (lo vemos en la sección 2).</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado dice "<b>los usuarios acceden desde la web y
        desde una app</b>", "<b>el sistema expone servicios</b>", "<b>se consulta desde distintos canales</b>".</p>
        <p><b>Ojo, conecta con:</b> en <b>PaqueRed</b> y en <b>VoltaRed</b>, los tres servicios del enunciado son
        servidores, y los transportistas, comercios y conductores son clientes distintos pegándole a los mismos
        servicios.</p>

        <h2>Red e IP</h2>
        <p><b>Qué es:</b> la IP es el número que identifica a una computadora para que le puedan mandar cosas.</p>
        <p><b>Ejemplo:</b> el sistema de correo postal. Cada casa tiene una <b>dirección</b> única
        ("Rivadavia 1234"). Si querés mandarle una carta a alguien, necesitás su dirección exacta; no alcanza con
        "la casa de Juan". La IP es esa dirección: <code>192.168.0.15</code>. La red es el correo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Tu computadora arma un <b>paquete</b> con los datos y le escribe la dirección de destino.</li>
          <li>El paquete <b>salta de router en router</b> hasta llegar a esa IP, como la carta pasa por varias sucursales.</li>
          <li>La máquina de destino recibe el paquete y <b>responde</b> a tu IP, que viaja en el remitente.</li>
        </ol>
        <p><b>Pros:</b></p>
        <ul>
          <li>Cualquier máquina del mundo puede hablar con cualquier otra si sabe su IP <i>(interoperabilidad)</i>.</li>
          <li>Si un camino se corta, el paquete <b>busca otro</b>; no depende de una sola ruta <i>(disponibilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Las IP son difíciles de recordar y cambian.</b> Eso lo resuelve el DNS, que viene abajo.</li>
          <li><b>La red falla, tarda y se satura.</b> No es mágica. Se mitiga asumiéndolo en el diseño: timeouts y reintentos (sección 4).</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> casi nunca sola. Aparece cuando hablás de <b>balanceadores</b>
        (reparten por IP y puerto) o de <b>sticky sessions</b> (mandar siempre al mismo servidor según la IP del
        cliente).</p>

        <h2>Puerto</h2>
        <p><b>Qué es:</b> un número que dice <b>con cuál</b> de los programas de esa máquina querés hablar.</p>
        <p><b>Ejemplo:</b> seguimos con el correo. La IP es la <b>dirección del edificio</b>; el puerto es el
        <b>número de departamento</b>. En Rivadavia 1234 viven cinco familias: si no ponés el depto, la carta no
        llega a nadie. En un servidor pasa igual: en la misma máquina puede haber un sitio web, una base de datos y
        un sistema de colas, cada uno escuchando en <b>su</b> puerto.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Cada programa del servidor <b>se queda escuchando</b> en un número de puerto.</li>
          <li>El cliente manda el pedido a <b>IP + puerto</b>.</li>
          <li>El sistema operativo mira el puerto y <b>le entrega el pedido al programa</b> que corresponde.</li>
        </ol>
        <p>Los que vas a ver: <b>80</b> (web sin cifrar), <b>443</b> (web cifrada, o sea HTTPS), <b>5432</b> o
        <b>3306</b> (bases de datos), <b>5672</b> (RabbitMQ, el sistema de colas).</p>
        <p><b>Pros:</b></p>
        <ul>
          <li>Una sola máquina puede correr <b>muchos servicios a la vez</b> sin pisarse <i>(uso de recursos)</i>.</li>
          <li>Permite <b>cerrar</b> lo que no debe estar abierto al mundo: dejás el 443 abierto y la base cerrada <i>(seguridad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Un puerto abierto de más es una puerta abierta.</b> Se mitiga con un firewall que sólo deja pasar los necesarios.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> en el <b>diagrama de despliegue</b>, cuando rotulás las flechas
        ("AMQP 5672", "HTTPS 443"), y cuando explicás que un <b>balanceador de capa 4</b> reparte mirando sólo IP y
        puerto, sin entender el contenido.</p>

        <h2>DNS</h2>
        <p><b>Qué es:</b> la guía telefónica de internet: traduce un nombre fácil a la IP de la máquina.</p>
        <p><b>Ejemplo:</b> la agenda de contactos del celular. Vos no te acordás del número de tu hermana: buscás
        "Sofía" y el teléfono sabe a qué número llamar. El <b>nombre</b> es <code>ddsi.dhem.tech</code>, el
        <b>número</b> es la IP, y la <b>agenda</b> es el DNS. Si Sofía cambia de número, actualizás la agenda y vos
        seguís llamando a "Sofía" igual que siempre.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Escribís un nombre en el navegador.</li>
          <li>El navegador le pregunta al DNS: "¿cuál es la IP de este nombre?".</li>
          <li>El DNS responde la IP, <b>y dice por cuánto tiempo vale esa respuesta</b> (eso se llama TTL, o sea, cuánto dura antes de volver a preguntar).</li>
          <li>El navegador <b>se guarda</b> esa respuesta y recién ahí manda el pedido a esa IP.</li>
        </ol>
        <p><b>Pros:</b></p>
        <ul>
          <li>Podés <b>cambiar de servidor</b> sin que nadie cambie nada: actualizás la agenda y listo <i>(mantenibilidad)</i>.</li>
          <li>Podés mandar a cada usuario <b>al servidor más cercano</b> según desde dónde entre <i>(performance)</i>.</li>
          <li>Si un servidor se cae, podés hacer que el nombre apunte a otro <i>(disponibilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Ese "por cuánto tiempo vale" juega en contra cuando hay una caída:</b> si dijiste que la respuesta dura una hora, la gente va a seguir yendo al servidor caído hasta que se le venza. Se mitiga poniendo tiempos cortos cuando esperás cambios.</li>
          <li>Si el DNS falla, <b>el sitio "no existe"</b> aunque el servidor esté perfecto. Se mitiga usando proveedores con varios servidores de DNS.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado habla de <b>varias regiones</b>, de mandar al
        usuario al <b>nodo más cercano</b>, o de <b>cambiar de servidor si uno se cae</b>.</p>
        <p><b>Ojo, conecta con:</b> es el <b>primer componente</b> del camino de cualquier pedido, antes incluso que la
        CDN. En el material de la cátedra aparece como pieza de la arquitectura distribuida, con tres usos:
        conmutar si una región cae, mandar a la región más cercana y repartir un porcentaje del tráfico a una versión
        nueva.</p>

        <h2>HTTP y HTTPS</h2>
        <p><b>Qué es:</b> el idioma con el que el cliente y el servidor se hablan por la web. La S es que va cifrado.</p>
        <p><b>Ejemplo:</b> mandar una carta. <b>HTTP</b> es una <b>postal</b>: cualquiera que la toque en el camino
        puede leerla. <b>HTTPS</b> es la misma carta dentro de un <b>sobre lacrado</b>: los carteros la llevan igual,
        pero nadie puede abrirla ni cambiarle el contenido sin que se note. El idioma de adentro —cómo se escribe el
        pedido— es el mismo en los dos casos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El cliente abre la conexión con el servidor.</li>
          <li>En HTTPS, primero <b>se ponen de acuerdo en una clave secreta</b> y el servidor muestra un certificado que prueba que es quien dice ser.</li>
          <li>El cliente manda el pedido escrito en ese idioma.</li>
          <li>El servidor responde, y la conversación se cierra (o se reutiliza para los siguientes pedidos).</li>
        </ol>
        <p><b>Pros de HTTPS:</b></p>
        <ul>
          <li>Nadie en el medio puede <b>leer</b> lo que mandás: contraseñas, datos personales <i>(seguridad: confidencialidad)</i>.</li>
          <li>Nadie puede <b>modificarlo</b> sin que se detecte <i>(seguridad: integridad)</i>.</li>
          <li>Sabés que estás hablando con el servidor real y no con un impostor <i>(seguridad: autenticidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Cifrar y descifrar cuesta un poquito de tiempo y de procesador.</b> Se mitiga haciendo que ese trabajo lo haga un componente del borde y no cada servicio.</li>
          <li><b>Los certificados vencen</b> y si te olvidás de renovarlo el sitio deja de funcionar. Se mitiga con renovación automática.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>siempre</b> que te pregunten por <b>confidencialidad</b>. Y hay
        un detalle que suma: aclarar que también va cifrado <b>el tráfico interno entre tus propios servicios</b>,
        porque "la red es segura" es una de las falacias clásicas de los sistemas distribuidos.</p>
        <p><b>Ojo, conecta con:</b> varios finales preguntan textualmente "<b>qué mecanismo de seguridad podría
        implementar para brindar confidencialidad en los datos almacenados</b>". Ahí HTTPS es la mitad de la respuesta
        (los datos <b>en viaje</b>); la otra mitad es cifrar los datos <b>guardados</b>.</p>

        <h2>Request y response (pedido y respuesta)</h2>
        <p><b>Qué es:</b> el pedido que manda el cliente y lo que el servidor le contesta.</p>
        <p><b>Ejemplo:</b> el mostrador de una farmacia. El <b>pedido</b> tiene tres partes: qué querés hacer
        ("comprar"), qué producto ("ibuprofeno de 400"), y tu documentación si hace falta (la receta). La
        <b>respuesta</b> también: un <b>cartelito</b> que dice cómo salió ("listo", "no tenemos", "falta la receta"),
        y el <b>producto</b> en sí, si lo hay.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El cliente arma el pedido: <b>el verbo</b> (qué quiere hacer), <b>la dirección</b> (sobre qué), <b>los datos extra</b> (quién sos, en qué formato querés la respuesta) y, si corresponde, <b>el contenido</b>.</li>
          <li>Lo manda por la red.</li>
          <li>El servidor lo lee, hace el trabajo y arma la respuesta.</li>
          <li>La respuesta vuelve con <b>un número que dice cómo salió</b> (el cartelito) y, normalmente, los datos.</li>
        </ol>
        <p>A los "datos extra" se les dice <b>cabeceras</b>: son como los renglones del sobre (de quién viene, en qué
        idioma, si tiene credencial). Y al contenido se le dice <b>cuerpo</b>.</p>
        <p><b>Pros:</b></p>
        <ul>
          <li>Cada pedido <b>se explica solo</b>: el servidor no necesita acordarse de nada anterior <i>(escalabilidad)</i>.</li>
          <li>Es un formato <b>estándar</b>, así que cualquier lenguaje puede hablarlo <i>(interoperabilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Como no se acuerda de nada, hay que mandar quién sos en cada pedido.</b> Eso se resuelve con la sesión o el token (sección 2).</li>
          <li><b>Una ida y vuelta por cada cosa</b> puede ser lento si pedís muchas cosas chicas. Se mitiga pidiendo todo junto.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando te piden <b>especificar una API</b>: ahí tenés que describir
        exactamente el pedido y la respuesta.</p>

        <h2>API y REST</h2>
        <p><b>Qué es:</b> una API es la lista de cosas que un sistema deja que le pidas. REST es una forma ordenada de
        armar esa lista.</p>
        <p><b>Ejemplo:</b> el <b>menú</b> de un restaurante. El menú es la API: dice exactamente qué podés pedir y
        cómo. No te deja entrar a la cocina ni te muestra la receta — y está bien, no la necesitás. <b>REST</b> es la
        <b>convención</b> de cómo se escribe ese menú: en vez de inventar un nombre raro para cada acción
        ("traerMilanesa", "cancelarMilanesa"), se organiza por <b>cosas</b> (los platos) y se usan siempre <b>los
        mismos cuatro verbos</b>: ver, pedir, cambiar, cancelar.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Se identifica <b>de qué cosas</b> habla el sistema: envíos, casilleros, usuarios. A cada cosa se le da una dirección: <code>/envios</code>.</li>
          <li>Para actuar sobre ellas se usan <b>cuatro verbos fijos</b>: <b>GET</b> (ver), <b>POST</b> (crear), <b>PUT</b> (reemplazar), <b>DELETE</b> (borrar).</li>
          <li>Si querés uno en particular, va en la dirección: <code>/envios/1042</code>.</li>
          <li>Los datos viajan en un formato de texto llamado <b>JSON</b>, que es una lista de "campo: valor" que cualquier lenguaje entiende.</li>
        </ol>
        <p><b>Pros:</b></p>
        <ul>
          <li>Como los verbos son siempre los mismos, <b>cualquiera entiende tu API sin que se la expliques</b> <i>(mantenibilidad)</i>.</li>
          <li>El servidor <b>no se acuerda de nada</b> entre pedidos, así que podés tener muchos servidores iguales <i>(escalabilidad)</i>.</li>
          <li>La misma API sirve para la web, la app y para otras empresas <i>(interoperabilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>A veces tenés que hacer varios pedidos</b> para armar una pantalla (el envío, después el destinatario, después el locker). Se mitiga con una consulta que traiga todo junto, o con GraphQL (sección 4).</li>
          <li><b>Si cambiás la lista, rompés a los que ya la usaban.</b> Se mitiga agregando cosas nuevas en vez de cambiar las viejas, y numerando las versiones.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>exponer los datos a terceros</b>", "<b>la app consume</b>",
        "<b>integrarse con otro sistema</b>", "<b>multi-canal</b>".</p>
        <p><b>Ojo, conecta con:</b> un final pide textualmente "<b>exponer una API REST de los Eventos: defina
        protocolo, métodos, códigos de estado, estructura del cuerpo de solicitud y respuesta y encabezados</b>".
        Es literalmente este concepto más el siguiente.</p>

        <h2>Códigos de estado</h2>
        <p><b>Qué es:</b> un número en la respuesta que dice en una sola mirada cómo salió el pedido.</p>
        <p><b>Ejemplo:</b> el cartelito de la farmacia. En vez de leer todo el párrafo, mirás el cartel:
        <b>verde</b> = listo · <b>amarillo</b> = te faltó algo a vos · <b>rojo</b> = el problema es nuestro. Lo
        importante es <b>de quién es la culpa</b>, porque eso cambia qué hacés después: si el error es tuyo, corregís
        el pedido; si es del servidor, volvés a intentar más tarde.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El servidor termina de procesar y <b>elige el número</b> según cómo salió.</li>
          <li>El número empieza con <b>2</b> si salió bien, con <b>4</b> si el pedido estaba mal hecho, con <b>5</b> si el servidor se rompió.</li>
          <li>El cliente <b>mira el primer dígito</b> y decide: mostrar el resultado, pedirle algo al usuario, o reintentar.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Número</th><th>Qué significa</th><th>En criollo</th></tr></thead>
          <tbody>
            <tr><td><b>200</b></td><td>OK</td><td>Listo, acá está lo que pediste</td></tr>
            <tr><td><b>201</b></td><td>Created</td><td>Lo creé (se usa al dar de alta algo)</td></tr>
            <tr><td><b>202</b></td><td>Accepted</td><td><b>Lo recibí, lo voy a procesar después.</b> Es la respuesta del trabajo asincrónico</td></tr>
            <tr><td><b>400</b></td><td>Bad Request</td><td>Me mandaste cualquier cosa (falta un campo, el formato está mal)</td></tr>
            <tr><td><b>401</b></td><td>Unauthorized</td><td><b>No sé quién sos.</b> No te identificaste</td></tr>
            <tr><td><b>403</b></td><td>Forbidden</td><td><b>Sé quién sos, pero no podés.</b> No tenés permiso</td></tr>
            <tr><td><b>404</b></td><td>Not Found</td><td>Eso que pedís no existe</td></tr>
            <tr><td><b>409</b></td><td>Conflict</td><td>Chocás con algo que ya existe (un código repetido)</td></tr>
            <tr><td><b>429</b></td><td>Too Many Requests</td><td>Pará un poco, estás pidiendo demasiado seguido</td></tr>
            <tr><td><b>500</b></td><td>Internal Server Error</td><td>Se rompió algo <b>acá adentro</b>. No es culpa tuya</td></tr>
            <tr><td><b>503</b></td><td>Service Unavailable</td><td>Ahora no puedo atenderte, probá más tarde</td></tr>
          </tbody>
        </table></div>
        <p><b>Pros:</b></p>
        <ul>
          <li>El cliente puede <b>reaccionar solo</b>, sin que una persona lea el mensaje <i>(mantenibilidad)</i>.</li>
          <li>Permite <b>reintentar sólo cuando tiene sentido</b>: ante un 500 sí, ante un 400 no, porque reintentar lo mismo mal hecho va a fallar igual <i>(disponibilidad)</i>.</li>
        </ul>
        <p><b>Contras:</b></p>
        <ul>
          <li><b>Si usás siempre 200, perdés toda la ventaja</b> y el cliente no puede distinguir nada. Se mitiga usándolos con criterio.</li>
          <li><b>El número solo no alcanza</b> para saber qué estuvo mal. Se mitiga devolviendo también un mensaje explicando el detalle.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando te piden <b>especificar una API</b>, cuando hablás de
        <b>protección de recursos</b> (401 contra 403) y cuando explicás una integración <b>asincrónica</b>, donde la
        respuesta correcta es <b>202</b>.</p>
        <p><b>Ojo, conecta con:</b> el <b>401 contra 403</b> es la pregunta de teoría más repetida de toda la materia.
        Y en el material de la cátedra está dicho así: si el recurso está protegido por autenticación y el usuario no
        se identificó, en una API se devuelve <b>401</b>; si ya está identificado pero su rol no alcanza, <b>403</b>.</p>
      `;
    },
  });
})();
