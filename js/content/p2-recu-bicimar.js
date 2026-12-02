/* ============================================================
   P2 · RECUPERATORIO REAL — BiciMar (turno 14hs, tomado)
   Enunciado real, transcripto de la hoja del examen, resuelto completo.
   4 secciones independientes de 100 puntos: Dominio, Arq I, Datos, Arq II.
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-recu-bicimar",
    title: "⭐ Recu real · BiciMar (14hs)",
    tag: "⭐",
    group: "Exámenes reales resueltos (P2)",
    resumen: "El recu real que tomaron (BiciMar, turno 14hs), transcripto y resuelto completo",
    keywords: ["recuperatorio", "bicimar", "bicicletas", "monopatines", "anclaje", "controlador de estacion", "candado inteligente", "telemetria", "consorcio intermunicipal", "pases", "tarifa por temporada", "dominio", "solid", "srp", "dip", "patrones", "der", "3fn", "desnormalizacion", "metricas", "cache", "webhook", "polling", "monolito", "nube"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Recu real, ya tomado</div>
          <h1>BiciMar — Movilidad Compartida en la Costa Atlántica</h1>
          <p class="lead">Este es el <b>enunciado real</b> del recuperatorio del turno 14hs, transcripto de la hoja
          del examen, resuelto completo. Sirve para dos cosas: practicar con el enunciado real, y confirmar que la
          estructura es <b>4 secciones independientes de 100 puntos</b> (no 50+50).</p>
        </div>

        <div class="callout key no-print-modelo">
          <button class="btn js-print" type="button">Imprimir el recu resuelto (A4)</button>
        </div>

        <div class="callout warn no-print-modelo">
          <div class="callout-title">Condiciones de aprobación (tal como figuran en la hoja)</div>
          <p>Cada sección (Modelado de Dominio, Arquitectura Parte I, Modelado de Datos y Arquitectura Parte II) suma
          <b>100 puntos</b>, se califica de forma <b>independiente</b> y se aprueba y recupera <b>por separado</b>. La
          calificación mínima de aprobación en cada sección es <b>Regular (55 puntos)</b>.</p>
        </div>

        <h2>Contexto general</h2>
        <div class="enunciado">
          <p>Los municipios de la Costa Atlántica se asociaron en un <b>consorcio intermunicipal</b>, un ente público
          que los representa en conjunto, y concesionaron a una empresa privada la operación de <b>BiciMar</b>: un
          servicio de bicicletas y monopatines eléctricos compartidos durante el verano. Los usuarios retiran un
          vehículo de una estación y lo devuelven en cualquier otra; la empresa opera y mantiene la flota y el
          consorcio controla el servicio y recibe una parte de la recaudación. <b>Entre diciembre y marzo la demanda
          se multiplica por diez</b>, con picos a la salida de la playa.</p>
          <p>Cada estación tiene un <b>Controlador de Estación</b> (equipo de cómputo en campo que valida retiros y
          devoluciones) y cada vehículo un <b>candado inteligente con GPS</b> que reporta su telemetría <b>cada 30
          segundos</b> por red celular. En médanos y balnearios alejados la <b>conectividad es intermitente</b>, con
          cortes de horas: <b>ningún evento de viaje ni telemetría puede perderse</b>, y los usuarios <b>deben poder
          devolver vehículos aun sin conexión</b> con el sistema central.</p>
        </div>

        <h2>Servicios del sistema (cada uno con su propia base de datos)</h2>
        <div class="enunciado">
          <p><b>Servicio de Telemetría</b> (preexistente): normaliza la telemetría de candados de distintos
          fabricantes hacia un modelo uniforme.</p>
          <p><b>Servicio de Usuarios y Pases</b> (preexistente): administra usuarios, el pase vigente de cada uno y
          sus medios de pago tokenizados.</p>
          <p><b>Servicio I — Estaciones, Flota y Tarifas</b> (a desarrollar): cada estación (nombre, dirección,
          localidad, coordenadas, tipo de ubicación) tiene <b>horarios por día de la semana, con una o más franjas
          que varían según la temporada</b> (alta, media, baja), y servicios de un catálogo (inflador, lockers,
          bebedero). Posee <b>anclajes</b> (número, tipo: con carga o mecánico, estado). Cada vehículo tiene <b>N° de
          serie único, patente municipal</b>, tipo de un catálogo (bicicleta mecánica, bicicleta eléctrica,
          monopatín; con velocidad máxima y autonomía), estado e historial de mantenimientos (fecha, tipo, técnico,
          descripción); <b>debe conocerse en qué anclaje estuvo a lo largo del tiempo</b>. Las tarifas definen cargo
          de desbloqueo y precio por minuto según <b>tipo de vehículo y temporada</b>, con vigencia desde-hasta (hasta
          opcional); hay una tarifa general y cada localidad puede tener tarifas propias, que prevalecen. El área
          comercial puede corregir una tarifa manteniendo su identificación.</p>
          <p><b>Servicio II — Viajes y Cobros</b> (a desarrollar): registra reservas (pueden vencer sin concretarse) y
          viajes, con o sin reserva: usuario, vehículo, estaciones de origen y destino, inicio, fin, minutos,
          recorrido, tarifa aplicada e importe. <b>Rechaza viajes de usuarios suspendidos por deuda.</b> El importe
          aplica la tarifa vigente y el <b>pase</b> del usuario: Pago por uso (desbloqueo más minutos), Pase Diario
          (sin desbloqueo; los primeros 45 minutos de cada viaje sin cargo) o Pase Temporada (hasta 60 minutos sin
          cargo; el excedente con 30% de descuento); <b>se prevén nuevos pases</b>. Cobra mediante una pasarela de
          pagos externa y reintenta hasta tres veces conservando cada resultado. <b>El importe debe poder auditarse
          tal como se informó al usuario, incluso años después.</b> Remite mensualmente al consorcio un reporte de
          uso y recaudación por localidad.</p>
          <p><b>Servicio III — Operación de Flota</b> (a desarrollar): responsable del estado operacional de cada
          vehículo. Procesa la telemetría según ese estado:</p>
          <ul>
            <li><b>Disponible:</b> actualiza posición y batería. Si informa movimiento sin viaje iniciado (posible robo), hace sonar la alarma, pasa a <b>Reportado como Robado</b> y notifica al supervisor.</li>
            <li><b>En Viaje:</b> deriva la telemetría a Viajes y Cobros. Si el vehículo sale de la zona habilitada, limita su velocidad y avisa al usuario.</li>
            <li><b>Inhabilitado por Clima:</b> registra la telemetría sin derivarla; el vehículo no puede retirarse.</li>
            <li><b>En Mantenimiento:</b> descarta la telemetría sin persistirla.</li>
            <li><b>Reportado como Robado:</b> registra cada telemetría y notifica la última posición al supervisor y a los técnicos de la zona.</li>
          </ul>
          <p>Además, ejecuta <b>comandos remotos</b> (bloquear, desbloquear, hacer sonar alarma, limitar velocidad)
          solicitados por empleados o por el propio sistema, validándolos según el estado del vehículo y registrando
          quién los solicitó, cuándo y su resultado. <b>Cada fabricante provee su propio SDK, con interfaz
          distinta</b>, para enviar comandos al candado; si el candado no responde, el comando queda pendiente y se
          reintenta. Los cambios de estado deben poder informarse a distintos interesados (supervisor, técnicos,
          Servicio II), previéndose incorporar otros. Ante alertas de viento o tormenta del <b>servicio
          meteorológico externo (que sólo admite consultas)</b>, inhabilita los monopatines.</p>
          <p><b>Roles:</b> los empleados acceden a varios sistemas internos. <b>Usuario:</b> sólo la app pública;
          consulta sus viajes y pagos. <b>Técnico de Calle:</b> comandos sólo sobre vehículos de su zona.
          <b>Supervisor de Operaciones:</b> comandos en cualquier zona y reportes operativos. <b>Administrador:</b>
          acceso completo. <b>Auditor del consorcio</b> (externo): sólo datos agregados por localidad; <b>nunca</b>
          datos personales ni viajes individuales.</p>
        </div>

        <h1 class="sec">Sección 1 · Modelado de Dominio (100 puntos)</h1>

        <h2>1) Documente la solución de diseño del Servicio III — Operación de Flota (70 puntos)</h2>
        <div class="card">
          <p><b>a)</b> Documente la solución mediante un diagrama de clases UML. <i>(40 puntos)</i></p>
          <p><b>b)</b> Detalle las decisiones de diseño tomadas, haciendo referencia explícita a: Cualidades de
          Diseño y Atributos de Calidad de Software; Principios SOLID; Utilización de Patrones de Diseño (en caso de
          haberlos aplicado), incluyendo <b>comparación contra al menos una propuesta alternativa</b>. <i>(20
          puntos)</i></p>
          <p><b>c)</b> Muestre mediante código o pseudocódigo <b>únicamente el método de la capa de servicios</b>
          que procesa una telemetría que informa movimiento para un vehículo en estado <b>Disponible</b>. No es
          necesario detallar la implementación de los objetos de dominio, repositorios ni integraciones externas que
          invoque. <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) y b): diagrama, patrones, SOLID y la comparación</summary>
          ${APP.uml(`classDiagram
    class Vehiculo {
      -nroSerie
      -patente
      -EstadoVehiculo estado
      +procesarTelemetria(Telemetria)
      +ejecutarComando(Comando) ResultadoComando
      +cambiarEstado(EstadoVehiculo)
    }
    class EstadoVehiculo {
      <<interface>>
      +procesarTelemetria(Vehiculo, Telemetria)
      +puedeRetirarse() bool
    }
    class Disponible
    class EnViaje
    class InhabilitadoPorClima
    class EnMantenimiento
    class ReportadoComoRobado
    class Comando {
      <<interface>>
      +ejecutar(AdapterCandado) ResultadoComando
    }
    class ComandoBloquear
    class ComandoDesbloquear
    class ComandoAlarma
    class ComandoLimitarVelocidad
    class AdapterCandado {
      <<interface>>
      +enviar(Comando) ResultadoComando
    }
    class AdapterCandadoFabricanteA
    class AdapterCandadoFabricanteB
    class InteresadoCambioEstado {
      <<interface>>
      +notificar(Vehiculo, EstadoVehiculo)
    }
    class NotificadorSupervisor
    class NotificadorTecnicosZona
    class NotificadorServicioViajes
    EstadoVehiculo <|.. Disponible
    EstadoVehiculo <|.. EnViaje
    EstadoVehiculo <|.. InhabilitadoPorClima
    EstadoVehiculo <|.. EnMantenimiento
    EstadoVehiculo <|.. ReportadoComoRobado
    Vehiculo --> EstadoVehiculo : state
    Comando <|.. ComandoBloquear
    Comando <|.. ComandoDesbloquear
    Comando <|.. ComandoAlarma
    Comando <|.. ComandoLimitarVelocidad
    Vehiculo --> Comando : command
    AdapterCandado <|.. AdapterCandadoFabricanteA
    AdapterCandado <|.. AdapterCandadoFabricanteB
    Comando --> AdapterCandado : adapter
    InteresadoCambioEstado <|.. NotificadorSupervisor
    InteresadoCambioEstado <|.. NotificadorTecnicosZona
    InteresadoCambioEstado <|.. NotificadorServicioViajes
    Vehiculo --> InteresadoCambioEstado : observer`, "Dominio de Operación de Flota")}

          <h3>Los patrones, con la justificación</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Patrón</th><th>Dónde</th><th>Por qué, atado al enunciado</th></tr></thead>
            <tbody>
              <tr><td><b>State</b></td><td><code>EstadoVehiculo</code></td><td>"Procesa la telemetría <b>según ese estado</b>" es casi textual: Disponible detecta robo, En Viaje deriva y limita velocidad, Inhabilitado por Clima registra sin derivar, En Mantenimiento descarta. Sin State es un <code>switch</code> de 5 casos repetido en cada método.</td></tr>
              <tr><td><b>Adapter</b></td><td><code>AdapterCandado</code></td><td>"Cada fabricante provee su propio SDK, con interfaz distinta". El dominio depende de <b>una</b> interfaz propia; cada SDK de fabricante se adapta a ella, y agregar un fabricante nuevo es agregar un Adapter.</td></tr>
              <tr><td><b>Command</b></td><td><code>Comando</code> (bloquear, desbloquear, alarma, limitar velocidad)</td><td>Los comandos remotos se <b>validan según el estado</b>, se <b>reintentan</b> si el candado no responde y se <b>registran</b> (quién, cuándo, resultado) — exactamente lo que Command habilita al convertir la acción en un objeto.</td></tr>
              <tr><td><b>Observer</b></td><td><code>InteresadoCambioEstado</code></td><td>"Deben poder informarse a distintos interesados... previéndose incorporar otros". El vehículo no conoce a sus notificadores concretos; agregar uno nuevo no lo modifica.</td></tr>
            </tbody>
          </table></div>

          <div class="callout key">
            <div class="callout-title">La comparación con una alternativa</div>
            <p><i>"Para los comandos al candado evalué dos alternativas: (A) un método por comando en
            <code>Vehiculo</code> (<code>bloquear()</code>, <code>desbloquear()</code>, <code>sonarAlarma()</code>...),
            y (B) <b>Command</b>, encapsulando cada orden como objeto. Descarté (A) porque no permite <b>reintentar</b>
            un comando pendiente sin volver a armar sus parámetros, ni <b>registrar</b> quién lo pidió sin agregar
            parámetros a cada método — cada comando nuevo obligaría a modificar <code>Vehiculo</code> (viola OCP).
            Elegí (B) porque un <code>Comando</code> pendiente es un objeto que se puede <b>guardar, reintentar y
            auditar</b> sin tocar el resto."</i></p>
          </div>

          <h3>SOLID aplicado</h3>
          <ul>
            <li><b>SRP</b> — <i>una clase, una razón para cambiar</i>. <code>Vehiculo</code> no sabe hablar el protocolo de ningún fabricante: eso vive en el <code>AdapterCandado</code>.</li>
            <li><b>OCP</b> — <i>abierto a extensión, cerrado a modificación</i>. Un fabricante nuevo es un Adapter nuevo; un comando nuevo es una clase nueva. Ninguno de los dos toca <code>Vehiculo</code>.</li>
            <li><b>DIP</b> — <i>depender de abstracciones, no de detalles</i>. <code>Comando</code> depende de la <b>interfaz</b> <code>AdapterCandado</code>, nunca de un SDK concreto de un fabricante.</li>
            <li><b>ISP</b> — <i>interfaces chicas y específicas</i>. <code>InteresadoCambioEstado</code> expone sólo <code>notificar()</code>, no toda la API del supervisor o de Servicio II.</li>
          </ul>
        </details>
        <details class="qa">
          <summary>Solución — c) el método de la capa de servicios</summary>
          ${APP.code(`// Capa de SERVICIOS (no es dominio ni repositorio)
class ServicioDeTelemetria {

    RepositorioVehiculos repositorioVehiculos;   // interfaz, inyectada

    void procesarTelemetria(String nroSerie, Telemetria telemetria) {

        Vehiculo vehiculo = repositorioVehiculos.buscarPorNroSerie(nroSerie);
        if (vehiculo == null) {
            throw new VehiculoNoEncontradoException(nroSerie);
        }

        // Delega en el ESTADO actual: "Disponible" sabe detectar un
        // posible robo ante movimiento sin viaje; "En Viaje" haria otra
        // cosa (derivar a Viajes y Cobros). Nada de esto va aca.
        vehiculo.procesarTelemetria(telemetria);

        repositorioVehiculos.guardar(vehiculo);
    }
}`, { label: "Capa de servicios — sin detalle de dominio ni de persistencia" })}
          <p class="mini">Corto a propósito: toda la lógica de "qué hacer según el estado" vive <b>dentro</b> de
          <code>vehiculo.procesarTelemetria()</code>, que es polimórfico. Mostrar la capa de servicios sin esa lógica
          es exactamente lo que pide el enunciado.</p>
        </details>

        <h2>2) Dado el siguiente diagrama de clases para Servicio II, responda Sí/No (30 puntos)</h2>
        <div class="card">
          <p>El equipo propuso el siguiente diagrama de clases para Viajes y Cobros. Responda Sí o No y justifique
          brevemente (1 o 2 renglones), haciendo referencia a cualidades de diseño, principios o patrones según
          corresponda <i>(10 puntos cada inciso)</i>:</p>
          ${APP.uml(`classDiagram
    class Viaje {
      <<abstract>>
      -id
      -usuario : Usuario
      -vehiculo : Vehiculo
      -tarifa : Tarifa
      -inicio
      -fin
      -importe
      -intentos : List~IntentoCobro~
      +finalizar(fin) void
      +calcularImporte()* BigDecimal
      +cobrar() void
      +generarReporteMensualConsorcio(mes) Reporte
    }
    class ViajePagoPorUso
    class ViajePaseDiario {
      -minutosSinCargo : int
    }
    class ViajePaseTemporada {
      -minutosSinCargo : int
      -descuento : double
    }
    class ClientePasarelaPagosRest {
      +cobrar(token, monto) RespuestaHttp
    }
    class Usuario
    class Tarifa
    Viaje <|-- ViajePagoPorUso
    Viaje <|-- ViajePaseDiario
    Viaje <|-- ViajePaseTemporada
    Viaje --> ClientePasarelaPagosRest
    Viaje --> Usuario
    Viaje --> Tarifa`, "Propuesta a auditar")}
          <p><b>a)</b> ¿Es adecuado modelar los distintos pases mediante subclases de Viaje?</p>
          <p><b>b)</b> ¿Es adecuado que Viaje dependa directamente de ClientePasarelaPagosRest para realizar el
          cobro?</p>
          <p><b>c)</b> ¿Es correcto que la generación del reporte mensual al consorcio sea responsabilidad de
          Viaje?</p>
        </div>
        <details class="qa">
          <summary>Solución — las tres son NO</summary>
          <p><b>a) NO.</b> El <b>pase</b> no cambia qué es un viaje: es la <b>forma de calcular</b> cuánto se cobra
          por él. Un viaje con Pase Diario y uno con Pase Temporada se comportan igual en todo salvo en el cálculo del
          importe. Modelarlo con subclases obliga a crear una clase nueva por cada pase futuro (el enunciado dice
          explícito <b>"se prevén nuevos pases"</b>, o sea que esto va a pasar) y mezcla identidad con un
          comportamiento que varía. Corresponde <b>Strategy</b>: una interfaz <code>CalculoImporte</code> inyectada en
          <code>Viaje</code>, no una jerarquía de herencia — así un pase nuevo es una clase nueva, sin tocar
          <code>Viaje</code> (OCP).</p>
          <p><b>b) NO.</b> Viola <b>DIP</b>: <code>Viaje</code>, que es dominio, depende de una clase <b>concreta</b>
          de infraestructura. Si cambia la pasarela o su API, hay que tocar el dominio. Corresponde que
          <code>Viaje</code> dependa de una <b>interfaz</b> propia (por ejemplo <code>ProcesadorDePagos</code>) y que
          <code>ClientePasarelaPagosRest</code> la implemente como Adapter en la capa de integración.</p>
          <p><b>c) NO.</b> Viola <b>SRP</b>: generar un reporte agregado mensual de recaudación por localidad para un
          tercero externo <b>no es responsabilidad de un viaje individual</b> — un viaje no tiene por qué saber sumar
          la recaudación de todos los viajes del mes. Esa lógica de agregación pertenece a un servicio de aplicación o
          a un componente de reportes, no a la entidad <code>Viaje</code>.</p>
          <p class="mini"><b>El patrón:</b> tres errores distintos en un mismo diagrama — herencia donde iba Strategy,
          dependencia directa a un detalle técnico (falta un Adapter, viola DIP) y una responsabilidad mal puesta
          (viola SRP). Mismo trío que auditar un DER por normalización, pero aplicado a clases.</p>
        </details>

        <h1 class="sec">Sección 2 · Arquitectura Parte I (100 puntos)</h1>

        <h2>1) Verdadero o falso — sin justificar (20 puntos)</h2>
        <div class="card">
          <p>Indicar con una cruz si cada afirmación es Verdadera o Falsa. No se requiere justificación <i>(5 puntos
          cada ítem)</i>.</p>
          <p><b>A.</b> Que un Técnico de Calle haya iniciado sesión correctamente es condición suficiente para que
          pueda desbloquear cualquier vehículo de la red.</p>
          <p><b>B.</b> Si el Servicio III publica el evento "vehículo reportado como robado" en un broker de
          mensajería, puede incorporarse un nuevo consumidor (por ejemplo, un servicio de la aseguradora) sin
          modificar el Servicio III.</p>
          <p><b>C.</b> Dado que los empleados acceden a varios sistemas internos, conviene que cada sistema mantenga
          su propio registro de usuarios y contraseñas, para que una falla en uno no afecte a los demás.</p>
          <p><b>D.</b> Si el Controlador de Estación reenvía los eventos acumulados al restablecerse la conexión, el
          sistema central necesita identificar unívocamente cada evento para poder descartar los que ya procesó.</p>
        </div>
        <details class="qa">
          <summary>Solución — A: Falso · B: Verdadero · C: Falso · D: Verdadero</summary>
          <p><b>A. Falso.</b> Login correcto es sólo <b>autenticación</b> ("¿quién sos?"). Que pueda operar <b>sólo
          vehículos de su zona</b> es <b>autorización</b>, una verificación distinta — un Técnico de Calle logueado y
          sin permiso sobre otra zona no debería poder desbloquear ahí. Confundir las dos es la trampa.</p>
          <p><b>B. Verdadero.</b> Es la ventaja de <b>pub/sub</b>: el publicador (Servicio III) no conoce a sus
          consumidores. Sumar la aseguradora como nuevo suscriptor del evento existente no toca al Servicio III
          (OCP a nivel de integración).</p>
          <p><b>C. Falso</b> — la contratrampa. Registros de usuarios <b>duplicados</b> por sistema es peor: hay que
          sincronizarlos a mano y un alta o baja puede no reflejarse en todos. Corresponde <b>centralizar</b> la
          identidad (IDM/SSO).</p>
          <p><b>D. Verdadero.</b> El broker entrega <b>al menos una vez</b>; sin una <b>clave de idempotencia</b> por
          evento, un reenvío del Controlador se procesaría dos veces.</p>
        </details>

        <h2>2) Integración con conectividad intermitente (30 puntos)</h2>
        <div class="card">
          <p>Considerando la conectividad intermitente de las estaciones y de los vehículos:</p>
          <p><b>a)</b> Diseñe el flujo de integración mediante el cual los eventos de retiro y devolución y la
          telemetría generados en campo llegan al sistema central y quedan disponibles para los Servicios II y III.
          Indique quién inicia cada comunicación, cómo se preservan los eventos durante un corte y cómo se reanuda su
          envío al restablecerse la conexión. <i>(20 puntos)</i></p>
          <p><b>b)</b> ¿Qué lógica e información deberían residir en el Controlador de Estación para que los
          usuarios puedan devolver (y eventualmente retirar) vehículos sin conexión con el sistema central? ¿Cómo y
          con qué frecuencia se mantendría actualizada esa información? Justifique en términos de atributos de
          calidad. <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) el flujo completo</summary>
          ${APP.uml(`flowchart LR
    V["Candado del vehiculo<br/>telemetria cada 30s"] --> CE["Controlador de Estacion"]
    CE -->|"1. agrupa y guarda<br/>en BD local"| LDB[("BD local<br/>del Controlador")]
    CE -->|"2. si hay red:<br/>HTTPS + Idempotency-Key"| ING["Ingesta central"]
    ING -->|"3. guarda + outbox"| DB[("BD Servicio III<br/>y Servicio II")]
    ING -->|"4. publica"| BR{{"«broker»<br/>cola eventos"}}
    BR --> S2["Servicio II"]
    BR --> S3["Servicio III"]
    LDB -.->|"si NO hay red:<br/>queda pendiente"| LDB
    LDB -->|"al reconectar:<br/>reenvia en orden,<br/>misma clave"| CE`, "Store-and-forward: estación → central")}
          <ol>
            <li><b>Quién inicia:</b> siempre el <b>Controlador de Estación</b> hacia el central, nunca al revés.</li>
            <li><b>Con conexión:</b> agrupa retiros, devoluciones y telemetría y los envía por HTTPS, cada evento con una <b>clave de idempotencia</b> generada en el dispositivo.</li>
            <li><b>Durante un corte:</b> no descarta nada — guarda cada evento en su <b>base de datos local</b>, en orden, marcado como pendiente.</li>
            <li><b>Al reconectar:</b> reenvía los pendientes <b>en el mismo orden</b>, con sus claves originales. El central descarta las claves ya procesadas.</li>
            <li>El central <b>publica</b> cada evento confirmado en un broker, para que tanto Servicio II (viajes) como Servicio III (estado del vehículo) lo consuman sin que la ingesta los conozca.</li>
          </ol>
        </details>
        <details class="qa">
          <summary>Solución — b) qué debe residir en el Controlador</summary>
          <p>Para poder <b>devolver</b> un vehículo sin conexión, el Controlador necesita, cacheado localmente:</p>
          <ul>
            <li>La lista de <b>anclajes de su estación</b> y cuáles están libres (lo mínimo para aceptar la devolución físicamente).</li>
            <li>El <b>pase vigente</b> del usuario (o al menos si está habilitado/suspendido por deuda), para no rechazar una devolución legítima.</li>
            <li>Las reglas de validación mismas: confirmar que el vehículo corresponde a un viaje abierto.</li>
          </ul>
          <p>Para <b>retirar</b> (más exigente, porque hay que cobrar), adicionalmente necesita la <b>tarifa
          vigente</b> de su localidad, para calcular un importe provisorio que se confirme al reconectar.</p>
          <p><b>Cómo se actualiza:</b> el central le empuja (o el Controlador consulta cada pocos minutos, cuando hay
          conexión) los cambios a esos datos. No hace falta que sea instantáneo.</p>
          <p><b>Atributos de calidad:</b> <b>Disponibilidad</b> — el servicio sigue operando durante el corte.
          <b>Consistencia eventual</b> — se acepta una copia local desactualizada por minutos, a cambio de poder
          operar sin red.</p>
        </details>

        <h2>3) Auditar tres decisiones de una consultora externa (30 puntos)</h2>
        <div class="card">
          <p>Para cada decisión, indique si es adecuada o no y justifique brevemente <i>(10 puntos cada una)</i>.</p>
          <p><b>D1.</b> Los Controladores de Estación envían cada evento de retiro o devolución mediante una llamada
          REST sincrónica al Servicio II; si la llamada falla, el evento se descarta y se registra el error en un
          log local.</p>
          <p><b>D2.</b> El reporte mensual al consorcio se genera y remite mediante una tarea programada, sin
          intervención de los usuarios.</p>
          <p><b>D3.</b> La restricción por zona de los Técnicos de Calle se resuelve ocultando, en la aplicación de
          técnicos, los vehículos de otras zonas.</p>
        </div>
        <details class="qa">
          <summary>Solución — D1 NO, D2 SÍ, D3 NO</summary>
          <p><b>D1. NO.</b> Viola directamente "ningún evento puede perderse": una llamada sincrónica que descarta el
          evento ante una falla de red garantiza pérdida en cuanto haya un corte de horas. Un log local es evidencia,
          no recuperación. Corresponde asincronía con store-and-forward (punto 2a).</p>
          <p><b>D2. SÍ.</b> Un reporte periódico que no depende de que alguien lo pida es exactamente una <b>tarea
          programada (cron)</b>.</p>
          <p><b>D3. NO.</b> Ocultar algo en la interfaz es usabilidad, no seguridad. Cualquiera que llame directo a la
          API podría operar vehículos de otra zona. La autorización por zona tiene que <b>validarse en el
          servidor</b>, nunca confiando en que el cliente no muestre la opción.</p>
        </details>

        <h2>4) Webhook vs. polling, con argumento económico (20 puntos)</h2>
        <div class="card">
          <p>La pasarela de pagos ofrece el endpoint <code>GET /pagos/{id}</code> para consultar el estado de un pago
          y <b>cobra un cargo por cada 10 consultas</b> que recibe. Además, acepta cualquier otra forma de
          comunicación que se mantenga simple, basada en llamadas REST. ¿Cómo debería el Servicio II enterarse de que
          un pago fue confirmado? Indique quién inicia la comunicación, qué interfaz debe exponer el sistema (método,
          recurso e información recibida), qué procesamiento realiza a continuación y qué ocurre si la misma
          confirmación se recibe dos veces. Compárelo con el mecanismo que propondría para obtener las alertas del
          servicio meteorológico externo, que sólo admite consultas.</p>
        </div>
        <details class="qa">
          <summary>Solución — webhook para la pasarela, polling para el meteorológico</summary>
          <h3>Pasarela de pagos: webhook</h3>
          <ul>
            <li><b>Quién inicia:</b> la <b>pasarela</b>, no el Servicio II.</li>
            <li><b>Interfaz que expone el sistema:</b> <code>POST /webhooks/pagos</code>, con el <code>id_viaje</code>, el <code>estado</code> del cobro y una firma para verificar que viene de la pasarela.</li>
            <li><b>Procesamiento:</b> valida la firma, busca el viaje, marca el cobro como confirmado.</li>
            <li><b>Si llega dos veces:</b> idempotencia — una clave única por viaje con restricción UNIQUE descarta el duplicado.</li>
          </ul>
          <p class="mini"><b>El argumento económico:</b> si el Servicio II <b>consultara</b> (polling) el estado de
          cada pago pendiente, pagaría un cargo cada 10 consultas — con miles de viajes en temporada, ese costo
          <b>crece con el tráfico sin necesidad</b>. El webhook es gratis en comparación: avisa una sola vez, cuando
          cambia de verdad.</p>
          <h3>Servicio meteorológico: polling, porque no hay otra opción</h3>
          <p>No ofrece webhook, así que hay que <b>consultar periódicamente</b> (cada 15-30 minutos) si hay alertas
          por localidad, cacheando la respuesta el tiempo que dure su validez.</p>
        </details>

        <h1 class="sec">Sección 3 · Modelado de Datos (100 puntos)</h1>

        <h2>1) Diseñe el modelo de datos del Servicio I — Estaciones, Flota y Tarifas (60 puntos)</h2>
        <div class="card">
          <p>Indique los supuestos que considere necesarios y justifique las decisiones más importantes en formato
          de viñetas, con un renglón como máximo por justificación.</p>
        </div>
        <details class="qa">
          <summary>Solución — DER del Servicio I</summary>
          ${APP.uml(`erDiagram
    TIPO_UBICACION ||--o{ ESTACION : clasifica
    LOCALIDAD ||--o{ ESTACION : agrupa
    ESTACION ||--|{ HORARIO_ATENCION : "tiene (1,N)"
    TEMPORADA ||--o{ HORARIO_ATENCION : "varia por"
    ESTACION ||--o{ ESTACION_SERVICIO : ofrece
    SERVICIO_COMPLEMENTARIO ||--o{ ESTACION_SERVICIO : "se ofrece en"
    ESTACION ||--|{ ANCLAJE : "posee (1,N)"
    ANCLAJE ||--|{ HISTORIAL_ANCLAJE : "historiza (1,N)"
    VEHICULO ||--|{ HISTORIAL_ANCLAJE : "historiza (1,N)"
    TIPO_VEHICULO ||--o{ VEHICULO : clasifica
    VEHICULO ||--o{ MANTENIMIENTO : recibe
    VEHICULO ||--|{ ESTADO_VEHICULO : "historiza (1,N)"
    LOCALIDAD ||--o{ TARIFA : "define propia (0,N)"
    TIPO_VEHICULO ||--o{ TARIFA : "se tarifa por"
    TEMPORADA ||--o{ TARIFA : aplica
    TIPO_UBICACION {
      int id_tipo_ubicacion PK
      string nombre "UNIQUE NOT NULL"
    }
    LOCALIDAD {
      int id_localidad PK
      string nombre "UNIQUE NOT NULL"
    }
    ESTACION {
      int id_estacion PK
      int id_localidad FK "NOT NULL"
      int id_tipo_ubicacion FK "NOT NULL"
      string nombre "NOT NULL"
      string direccion "NOT NULL - EMBEBIDA"
      decimal latitud "DECIMAL(9,6) NOT NULL"
      decimal longitud "DECIMAL(9,6) NOT NULL"
    }
    TEMPORADA {
      int id_temporada PK
      string nombre "UNIQUE NOT NULL - ALTA, MEDIA, BAJA"
    }
    HORARIO_ATENCION {
      int id_horario PK
      int id_estacion FK "NOT NULL"
      int id_temporada FK "NOT NULL"
      int dia_semana "CHECK (1..7) NOT NULL"
      time hora_desde "NOT NULL"
      time hora_hasta "NOT NULL"
    }
    SERVICIO_COMPLEMENTARIO {
      int id_servicio PK
      string nombre "UNIQUE NOT NULL - INFLADOR, LOCKERS, BEBEDERO"
    }
    ESTACION_SERVICIO {
      int id_estacion PK "y FK"
      int id_servicio PK "y FK"
    }
    ANCLAJE {
      int id_anclaje PK
      int id_estacion FK "NOT NULL"
      int numero "NOT NULL - UNIQUE con id_estacion"
      string tipo "CHECK (CON_CARGA, MECANICO) NOT NULL"
      string estado "CHECK (LIBRE, OCUPADO, FUERA_SERVICIO)"
    }
    TIPO_VEHICULO {
      int id_tipo_vehiculo PK
      string codigo "UNIQUE NOT NULL - BICI_MECANICA, BICI_ELECTRICA, MONOPATIN"
      decimal velocidad_maxima_kmh "NOT NULL"
      int autonomia_minutos "NOT NULL"
    }
    VEHICULO {
      int id_vehiculo PK
      string nro_serie "UNIQUE NOT NULL - clave natural"
      string patente_municipal "UNIQUE NOT NULL - segunda clave natural"
      int id_tipo_vehiculo FK "NOT NULL"
      string estado_operativo "CHECK (OPERATIVO, EN_REPARACION, BAJA)"
    }
    HISTORIAL_ANCLAJE {
      int id_historial PK
      int id_vehiculo FK "NOT NULL"
      int id_anclaje FK "NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es el anclaje vigente"
    }
    MANTENIMIENTO {
      int id_mantenimiento PK
      int id_vehiculo FK "NOT NULL"
      datetime fecha "NOT NULL"
      string tipo "CHECK (PREVENTIVO, CORRECTIVO) NOT NULL"
      string tecnico "NOT NULL"
      string descripcion
    }
    ESTADO_VEHICULO {
      int id_estado PK
      int id_vehiculo FK "NOT NULL"
      string disponibilidad "CHECK (DISPONIBLE, EN_VIAJE, INHABILITADO_CLIMA, EN_MANTENIMIENTO, REPORTADO_ROBADO) NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es el estado vigente"
    }
    TARIFA {
      int id_tarifa PK
      int id_localidad FK "NULL - si es NULL es la tarifa GENERAL"
      int id_tipo_vehiculo FK "NOT NULL"
      int id_temporada FK "NOT NULL"
      decimal cargo_desbloqueo "NOT NULL"
      decimal precio_minuto "NOT NULL"
      date vigente_desde "NOT NULL"
      date vigente_hasta "NULL - vigencia abierta"
    }`, "Servicio I — Estaciones, Flota y Tarifas")}

          <h3>Supuestos</h3>
          <ul>
            <li>Un vehículo puede reanclarse entre anclajes y estaciones distintas, y hay que conocer dónde estuvo en cada momento.</li>
            <li>Las temporadas (alta, media, baja) son un catálogo fijo con fechas conocidas de antemano.</li>
            <li>No puede haber dos tarifas vigentes a la vez para la misma localidad, tipo de vehículo y temporada.</li>
          </ul>

          <h3>Justificaciones (una línea cada una)</h3>
          <ul>
            <li><b>HISTORIAL_ANCLAJE con desde/hasta</b> — "debe conocerse en qué anclaje estuvo a lo largo del tiempo": una FK simple sólo guardaría la ubicación actual.</li>
            <li><b>ESTADO_VEHICULO con desde/hasta</b> — igual razón para la disponibilidad operativa.</li>
            <li><b>HORARIO_ATENCION con FK a TEMPORADA</b> — "franjas que varían según la temporada": la combinación día+franja ya no alcanza sola, la temporada es otra dimensión necesaria.</li>
            <li><b>TIPO_VEHICULO como catálogo</b> — velocidad máxima y autonomía se escriben una vez por tipo, no repetidas en cada vehículo.</li>
            <li><b>nro_serie Y patente_municipal, las dos UNIQUE, PK subrogada</b> — son dos claves naturales distintas; si cualquiera de las dos se corrige, no hay que propagar el cambio a las FK.</li>
            <li><b>TARIFA con id_localidad NULL = tarifa general</b> — una sola entidad resuelve general y propias por localidad.</li>
            <li><b>Sin FK a otros servicios</b> (Usuarios y Pases, Telemetría) — cada servicio tiene su propia base.</li>
          </ul>
        </details>

        <h2>2) Dado el siguiente diagrama para Servicio II, responda Sí/No (20 puntos)</h2>
        <div class="card">
          <p>Dado el diagrama propuesto para Viaje (con <code>id_reserva FK</code>, <code>id_usuario FK</code>,
          <code>id_vehiculo FK</code>, <code>id_tarifa FK</code>, <code>id_estacion_origen FK</code>,
          <code>id_estacion_destino FK</code>, <code>tipo_vehiculo VARCHAR(30)</code>,
          <code>autonomia_km INT</code> —ambos derivables de <code>id_vehiculo</code>—, <code>inicio</code>,
          <code>fin NOT NULL</code>, <code>minutos NOT NULL</code>, <code>importe DECIMAL(10,2) NOT NULL</code>,
          <code>recorrido VARCHAR(4000)</code> guardando una lista de coordenadas separadas por punto y coma, y
          <code>cobro_intento1_fecha</code>, <code>cobro_intento1_resultado</code>, <code>cobro_intento2_…</code>,
          <code>cobro_intento3_…</code>), responda Sí o No y justifique (1 o 2 renglones, 5 puntos cada inciso):</p>
          <p><b>a)</b> Si el área operativa corrige la autonomía de un tipo de vehículo, ¿alcanza con actualizar un
          único registro de este servicio?</p>
          <p><b>b)</b> ¿Es correcto que las entidades de este servicio tengan claves foráneas hacia USUARIO,
          VEHICULO, TARIFA y ESTACION?</p>
          <p><b>c)</b> ¿Es adecuado almacenar el recorrido del viaje en la columna recorrido como una lista de
          coordenadas separadas por punto y coma?</p>
          <p><b>d)</b> ¿Es correcto que fin, id_estacion_destino, minutos e importe se definan como NOT NULL?</p>
        </div>
        <details class="qa">
          <summary>Solución — las cuatro son NO</summary>
          <p><b>a) NO.</b> <code>tipo_vehiculo</code> y <code>autonomia_km</code> están <b>duplicados</b>: ya son
          derivables vía <code>id_vehiculo</code> hacia el Servicio I. Corregir el catálogo <b>no alcanza</b>: los
          viajes <b>ya registrados</b> que guardaron el valor viejo no se actualizan solos. Es una dependencia
          transitiva, sin que el enunciado declare que sea un snapshot a propósito (no hay ninguna frase como "tal
          como se informó" que lo justifique para estos dos campos). Corresponde no duplicarlos y consultarlos al
          Servicio I cuando hagan falta.</p>
          <p><b>b) NO.</b> Cada servicio tiene su propia base de datos; no existe integridad referencial entre bases
          distintas. Se guardan como referencias lógicas, sin FK.</p>
          <p><b>c) NO.</b> Viola 1FN: una lista de coordenadas separadas por punto y coma mete <b>varios valores en
          una sola celda</b>. Corresponde una entidad <code>PUNTO_RECORRIDO</code> (id, id_viaje FK, orden, latitud,
          longitud, momento) — o, dado el volumen (telemetría de posición), considerar una base de series de tiempo en
          vez de la relacional.</p>
          <p><b>d) NO.</b> Esos cuatro campos sólo se conocen <b>cuando el viaje termina</b>. Mientras el viaje está
          en curso, no hay fin, ni estación de destino, ni minutos, ni importe todavía — forzarlos a NOT NULL
          impediría registrar un viaje recién iniciado. Tienen que ser <b>nullable</b>, completándose al finalizar.</p>
          <p class="mini"><b>Y de yapa, el de siempre:</b> los tres <code>cobro_intentoN</code> son un grupo
          repetitivo que viola 1FN — corresponde la entidad <code>INTENTO_COBRO</code>.</p>
        </details>

        <h2>3) Snapshot y desnormalización (20 puntos)</h2>
        <div class="card">
          <p><b>a)</b> El 3/1 un usuario con Pase Diario realizó un viaje de 50 minutos y abonó el importe informado.
          El 10/1 cambió su pase a Pase Temporada. Hoy, al consultar el comprobante del 3/1, el Servicio II obtiene el
          pase vigente del usuario desde el Servicio de Usuarios y Pases y muestra un importe distinto del cobrado.
          ¿Qué problema de modelado explica lo ocurrido? ¿Qué datos agregaría y en qué entidad? ¿Consistencia o
          performance? <i>(10 puntos)</i></p>
          <p><b>b)</b> El panel de operadores muestra, para cada estación, la cantidad de vehículos anclados por
          tipo. Hoy se obtiene a partir del historial de anclajes (varios millones de registros) y, en temporada
          alta, la consulta demora más de 8 segundos. Proponga una desnormalización: qué dato almacenaría, en qué
          entidad y cómo lo mantendría actualizado. ¿De qué tipo de desnormalización se trata y qué riesgo
          introduce? <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) por consistencia</summary>
          <p><code>VIAJE</code> no guarda el importe de forma independiente del pase <b>actual</b> del usuario: al
          consultar el comprobante, se vuelve a calcular con el pase <b>vigente hoy</b>, que ya cambió. Se agregan en
          <code>VIAJE</code> los valores <b>congelados al finalizar</b>: <code>pase_aplicado</code>,
          <code>minutos_sin_cargo_aplicados</code>, <code>descuento_aplicado</code>, <code>precio_minuto_aplicado</code>.
          Es desnormalización <b>por consistencia</b>: el enunciado pide textual "el importe debe poder auditarse tal
          como se informó, incluso años después" — no se duplica para acelerar nada, se duplica para que el
          comprobante sea fiel a lo que pasó ese día.</p>
        </details>
        <details class="qa">
          <summary>Solución — b) por performance</summary>
          <p>Se agrega una tabla resumen <code>ESTACION_TIPO_DISPONIBLE</code> (id_estacion, id_tipo_vehiculo,
          cantidad), que se <b>incrementa o decrementa</b> cada vez que se cierra una fila de
          <code>HISTORIAL_ANCLAJE</code> (un vehículo entra o sale de un anclaje de esa estación), en la misma
          transacción o vía un evento. Es desnormalización <b>por performance</b>: el objetivo es no contar millones
          de filas en cada consulta del panel. <b>Riesgo:</b> el contador puede <b>desincronizarse</b> si algún
          cambio no lo actualiza (una transacción que falla a medias) — se mitiga con una <b>reconciliación
          periódica</b> que recalcula el contador desde el historial real.</p>
        </details>

        <h1 class="sec">Sección 4 · Arquitectura Parte II (100 puntos)</h1>

        <h2>1) Tabla de métricas (16 puntos)</h2>
        <div class="card">
          <p>El Servicio II corre en tres instancias fijas detrás de un balanceador. El sábado 2/1 a las 19:30 los
          usuarios reportan que la app "queda cargando" al devolver vehículos. No hubo despliegues desde el 28/12.</p>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Hora</th><th>Latencia p95</th><th>Tráfico (sol./min)</th><th>Errores (% 5xx)</th><th>Saturación (% CPU)</th></tr></thead>
            <tbody>
              <tr><td>17:30</td><td>0,5 s</td><td>950</td><td>0,2 %</td><td>38 %</td></tr>
              <tr><td>18:00</td><td>0,6 s</td><td>1.450</td><td>0,2 %</td><td>54 %</td></tr>
              <tr><td>18:30</td><td>0,9 s</td><td>2.300</td><td>0,6 %</td><td>79 %</td></tr>
              <tr><td>19:00</td><td>2,2 s</td><td>3.100</td><td>2,5 %</td><td>96 %</td></tr>
              <tr><td>19:30</td><td>4,1 s</td><td>3.350</td><td>6,3 %</td><td>99 %</td></tr>
            </tbody>
          </table></div>
          <p><b>a)</b> Interprete la evolución de cada una de las cuatro señales <i>(8 puntos)</i>. <b>b)</b> El
          equipo propone agregar dos instancias. ¿Resolvería el problema? ¿Por qué? ¿Qué acción inmediata tomaría?
          <i>(4 puntos)</i>. <b>c)</b> ¿Qué alerta configuraría para detectarlo antes que los usuarios? Indique
          señal y criterio de disparo <i>(4 puntos)</i>.</p>
        </div>
        <details class="qa">
          <summary>Solución</summary>
          <p><b>a) Es un problema de demanda real.</b> El tráfico <b>crece genuinamente</b>: 950 → 3.350 solicitudes
          por minuto (x3,5). La latencia crece mucho <b>más rápido</b> que el tráfico: 0,5 s → 4,1 s (x8,2). La
          saturación de CPU llega al <b>99%</b>, casi sin margen, y los errores recién aparecen <b>después</b> que la
          saturación ya estaba alta (patrón saturación → latencia → errores). Como no hubo despliegue desde el 28/12,
          se descarta un bug introducido por un cambio: es <b>demanda real</b> chocando contra una capacidad
          insuficiente.</p>
          <p><b>b) Agregar dos instancias puede no alcanzar.</b> Que la latencia crezca <b>más que proporcionalmente</b>
          respecto del tráfico sugiere un recurso que <b>no escala linealmente</b> con más instancias de aplicación —
          casi siempre la <b>base de datos</b> compartida (más instancias abren más conexiones contra la misma base).
          Agregar instancias <b>ayuda</b> a repartir el procesamiento, pero si el cuello está en la base, no lo
          resuelve del todo. <b>Acción inmediata:</b> escalar ahora como paliativo (autoescalado si está
          configurado), y en paralelo revisar con <b>trazas distribuidas</b> y el registro de consultas lentas dónde
          está realmente el cuello antes de prometer que alcanza con sumar instancias.</p>
          <p><b>c) Alerta sobre la saturación</b> (% CPU o conexiones a la base), con umbral de <b>70-80% sostenido
          durante varios minutos</b> — es la señal que <b>anticipa</b>: en esta tabla ya estaba en 79% a las 18:30,
          media hora antes de que los usuarios notaran algo.</p>
        </details>

        <h2>2) Integración con un externo intermitente — ARCA (24 puntos)</h2>
        <div class="card">
          <p>Hoy, al finalizar un viaje, el Servicio II realiza dentro de la misma solicitud: (1) el cálculo del
          importe, (2) la emisión de la factura electrónica en el web service de <b>ARCA</b> (no modificable,
          intermitente en temporada alta, con respuestas de hasta 30 segundos), (3) el envío del comprobante por
          correo y (4) la actualización de la disponibilidad de la estación en el Servicio I. Cuando ARCA falla, la
          devolución queda sin confirmar, y se emitieron facturas duplicadas. El negocio acepta diferir la factura y
          el correo.</p>
          <p><b>a)</b> ¿Qué tareas deben resolverse sincrónicamente, dentro de la solicitud, y cuáles pueden
          diferirse? Justifique <i>(8 puntos)</i>. <b>b)</b> Proponga un mecanismo para las tareas diferidas y
          describa el flujo: ¿cómo garantiza que ninguna se pierda si quien la procesa falla, y cómo trata la
          intermitencia del sistema externo? <i>(8 puntos)</i>. <b>c)</b> ¿Cómo evita que una misma tarea produzca
          efectos duplicados? ¿Qué hace con las tareas que nunca pueden completarse? <i>(8 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución</summary>
          <h3>a) Qué va sincrónico y qué diferido</h3>
          <ul>
            <li><b>Sincrónico:</b> calcular el importe (lógica propia, rápida, sin dependencias externas) y actualizar la disponibilidad de la estación (interna, rápida, necesaria para que el mapa refleje el anclaje liberado al instante).</li>
            <li><b>Diferido:</b> emitir la factura en ARCA (externo, no modificable, intermitente, hasta 30 s) y enviar el correo (notificación, no bloquea el cierre del viaje). El negocio ya aceptó esto.</li>
          </ul>
          <p class="mini"><b>Por qué separar así:</b> lo sincrónico es todo lo que <b>el usuario necesita ya</b> para
          que el viaje quede cerrado y el vehículo quede libre. Lo diferido es todo lo que depende de un tercero
          intermitente o que no necesita confirmación inmediata.</p>
          <h3>b) Mecanismo: outbox + cola + worker</h3>
          <ol>
            <li>Al finalizar el viaje, el Servicio II guarda el viaje y, en la <b>misma transacción</b>, escribe en una tabla <b>outbox</b> las tareas pendientes (factura, correo).</li>
            <li>Un job programado lee el outbox y publica en una <b>cola</b> por tarea (una para facturación, otra para correo), para que cada una se reintente por separado.</li>
            <li>Un <b>worker</b> consume y llama a ARCA con <b>timeout corto</b> (3-5 s, nunca los 30 que tarda), <b>reintentos con backoff</b> y <b>circuit breaker</b> si ARCA sigue intermitente.</li>
            <li>El worker da el <b>ACK recién tras el éxito</b>; si muere antes, el broker reentrega el mensaje a otro worker — nada se pierde, porque el mensaje nunca se confirmó.</li>
          </ol>
          <h3>c) Idempotencia y DLQ</h3>
          <p>Cada tarea lleva una <b>clave de idempotencia</b> (<code>id_viaje</code> + tipo de tarea) con restricción
          UNIQUE: antes de facturar, el worker verifica si ya existe una factura para ese viaje — eso es exactamente
          lo que evita las <b>facturas duplicadas</b> que ya ocurrieron. Tras <b>N reintentos</b> fallidos, la tarea
          va a una <b>DLQ</b> con alerta, para revisión manual, sin bloquear el resto de las facturas pendientes.</p>
        </details>

        <h2>3) Auditar tres decisiones de caché (24 puntos)</h2>
        <div class="card">
          <p>La app y la web muestran un mapa con las 350 estaciones. La ficha de cada una (datos, horarios,
          servicios y tarifas vigentes) y su disponibilidad (vehículos por tipo y anclajes libres) se consultan
          30.000 veces por minuto en los picos, 80% sobre las mismas 40 estaciones, con la base del Servicio I sobre
          el 85% de CPU. La ficha cambia pocas veces por temporada, las tarifas semanalmente (con correcciones
          posibles en cualquier momento) y la disponibilidad en segundos. La app también muestra "Mis viajes", con
          datos personales del usuario. Para reducir la carga, el equipo propone incorporar una caché distribuida con
          las siguientes decisiones:</p>
          <p><b>C1.</b> Almacenar la ficha completa de cada estación, incluidas las tarifas, con una expiración de
          24 horas.</p>
          <p><b>C2.</b> Almacenar la disponibilidad de cada estación con la misma expiración que su ficha.</p>
          <p><b>C3.</b> Almacenar la respuesta de "Mis viajes" usando como clave la URL de la consulta, sin incluir
          al usuario.</p>
          <p><b>a)</b> Indique si cada decisión es adecuada o no; para las que no lo sean, explique el problema y
          proponga una alternativa <i>(12 puntos)</i>. <b>b)</b> ¿Incorporaría además algún otro nivel de caché (por
          ejemplo, en el cliente o en una CDN)? ¿Para qué datos? <i>(6 puntos)</i>. <b>c)</b> ¿Qué métricas
          observaría para comprobar que la caché cumple su objetivo? <i>(6 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — C1 y C2 no, C3 no</summary>
          <p><b>C1. NO.</b> Mezcla en una sola entrada con un único TTL dos datos de volatilidad distinta: la ficha
          tolera 24h, pero las <b>tarifas pueden corregirse en cualquier momento</b> y no hay invalidación mencionada
          — una corrección no se reflejaría hasta 24h después. <b>Alternativa:</b> separar ficha (TTL largo) de
          tarifas (TTL corto, 5-15 min, más <b>invalidación activa</b> al corregir).</p>
          <p><b>C2. NO.</b> La disponibilidad cambia <b>en segundos</b>; 24h de expiración mostraría anclajes libres
          que ya están ocupados o viceversa. <b>Alternativa:</b> no cachear la disponibilidad, o cachearla con un TTL
          de pocos segundos, revalidando siempre contra la fuente de verdad antes de confirmar un retiro.</p>
          <p><b>C3. NO, y es la más grave.</b> Si la clave es sólo la URL y <b>no incluye al usuario</b>, dos usuarios
          distintos consultando "Mis viajes" por la misma ruta recibirían la <b>misma respuesta cacheada</b>: el
          usuario B vería los viajes del usuario A. Es una <b>fuga de datos personales</b>. <b>Alternativa:</b> no
          cachear "Mis viajes" en una caché compartida, o incluir el identificador del usuario en la clave.</p>
          <p><b>b)</b> <b>CDN</b> para la lista de estaciones del mapa (estática, pública) y recursos estáticos de la
          app. Nada personalizado va ahí.</p>
          <p><b>c)</b> <b>Tasa de aciertos</b> por tipo de dato · <b>CPU de la base</b> del Servicio I bajando del
          85% · <b>consultas por minuto</b> contra la base, antes y después · <b>latencia p95</b> de la ficha.</p>
        </details>

        <h2>4) Arquitectura del lanzamiento (36 puntos)</h2>
        <div class="card">
          <p>Primer lanzamiento con 5 desarrolladores y 4 meses. Entre diciembre y marzo el Servicio II recibe hasta
          <b>10 veces</b> su carga habitual; fuera de temporada la demanda es mínima. El Servicio I cambia poco y el
          Servicio de Usuarios y Pases (datos personales y medios de pago) podría reutilizarse en otros servicios del
          consorcio. Clientes: sitio web y app (usuarios), panel web (operadores y auditores), y app para Técnicos de
          Calle, que trabajan en zonas con conectividad inestable.</p>
          <p><b>a)</b> ¿Monolito (modular) o arquitectura de servicios? ¿Lo desplegaría en la nube o on-premise?
          Justifique con al menos tres atributos de calidad (defínalos) <i>(10 puntos)</i>. <b>b)</b> Genere el
          Diagrama de Componentes y Despliegue de su propuesta (clientes, exposición y escalado, almacenamiento)
          <i>(12 puntos)</i>. <b>c)</b> ¿Cómo manejaría las sesiones con servidores stateless? ¿Qué incluiría el
          token y cómo lo validarían los servicios sin consultar en cada solicitud al servicio que administra los
          usuarios? <i>(7 puntos)</i>. <b>d)</b> ¿Qué tipo de cliente propondría para el panel web (liviano, liviano
          desacoplado o pesado) y qué tipo de app (nativa o híbrida) para los Técnicos de Calle? Justifique con
          atributos de calidad <i>(7 puntos)</i>.</p>
        </div>
        <details class="qa">
          <summary>Solución — a) Monolito modular, en la nube</summary>
          <p><b>Monolito modular</b>, con un módulo por servicio y <b>un esquema de base separado por módulo</b>,
          desplegado en la <b>nube</b>.</p>
          <ul>
            <li><b>Mantenibilidad</b> — <i>facilidad para modificar el sistema con el equipo disponible</i>. Con 5 personas, microservicios imponen despliegues independientes y consistencia eventual: infraestructura que se come el plazo de 4 meses.</li>
            <li><b>Elasticidad</b> — <i>ajustar recursos a la demanda, pagando sólo lo que se usa</i>. "Fuera de temporada la demanda es mínima": mantener hardware propio para un pico de 3 meses al año y que el resto del tiempo esté ocioso es justo lo que la nube evita. <b>Esto decide nube sobre on-premise.</b></li>
            <li><b>Escalabilidad</b> — <i>sostener más carga agregando recursos</i>. El x10 se cubre escalando el monolito horizontalmente con autoescalado.</li>
          </ul>
        </details>
        <details class="qa">
          <summary>Solución — b) Diagrama de componentes y despliegue</summary>
          ${APP.uml(`flowchart TB
    subgraph CAMPO["Estaciones — conectividad intermitente"]
      CE["«nodo» Controlador de Estacion<br/>«cliente pesado» autonomo<br/>BD local"]
    end
    subgraph CLI["Clientes"]
      WC["Sitio web usuarios<br/>«liviano desacoplado»"]
      AC["App movil usuarios<br/>«hibrida»"]
      PO["Panel operadores y auditores<br/>«pesado / SPA»"]
      AT["App Tecnicos de Calle<br/>«hibrida offline-first»"]
    end
    CDN["«CDN»<br/>mapa, estaticos"]
    LB["«balanceador»<br/>HTTPS 443, health checks"]
    GW["«API Gateway»<br/>valida JWT, rate limit"]
    subgraph NUBE["Nube — N instancias, autoescalado x10"]
      M1["Modulo Estaciones,<br/>Flota y Tarifas"]
      M2["Modulo Viajes<br/>y Cobros"]
      M3["Modulo Operacion<br/>de Flota"]
    end
    RD[("«cache» Redis")]
    BR{{"«broker» AMQP 5672"}}
    WK["Workers<br/>factura, correo, reportes"]
    DB1[("BD Estaciones")]
    DB2[("BD Viajes<br/>+ replica de lectura")]
    DB3[("BD Operacion de Flota")]
    TS[("«serie de tiempo»<br/>telemetria")]
    ARCA["«externo»<br/>ARCA"]
    PG["«externo»<br/>Pasarela de pagos"]
    CE -->|"HTTPS + reenvio diferido"| LB
    WC --> CDN
    AC --> CDN
    PO --> CDN
    AT --> CDN
    CDN --> LB
    LB --> GW
    GW --> M1
    GW --> M2
    GW --> M3
    M1 --> RD
    M1 --> DB1
    M2 --> DB2
    M2 --> BR
    M3 --> DB3
    M3 --> TS
    BR --> WK
    WK --> ARCA
    WK --> PG
    BR -.->|"tras N fallos"| DLQ{{"DLQ + alerta"}}`, "Componentes y despliegue — BiciMar")}
        </details>
        <details class="qa">
          <summary>Solución — c) Sesiones y token</summary>
          <p><b>JWT firmado:</b> con varias instancias detrás de un balanceador, la sesión en memoria obliga a sticky
          sessions, que no sobreviven la caída de una instancia.</p>
          <p><b>Qué lleva:</b> <code>sub</code> (id de usuario) · <code>rol</code> (USUARIO, TECNICO_CALLE,
          SUPERVISOR, ADMINISTRADOR, <b>AUDITOR</b>) · <code>alcance</code> (<code>id_zona</code> para el técnico,
          <code>id_localidad</code> para el auditor — el AUDITOR lleva un alcance que lo limita a <b>vistas
          agregadas</b>, nunca a viajes individuales ni datos personales) · <code>exp</code> corto (5-15 min) ·
          <code>iss</code>, <code>aud</code>, <code>jti</code>. Nunca datos sensibles: codificado en Base64, no
          cifrado.</p>
          <p><b>Validación sin consultar:</b> <b>firma asimétrica</b>. El servicio de Usuarios y Pases firma con su
          clave privada y publica la pública; cada servicio la descarga al arrancar y verifica la firma localmente,
          más <code>exp</code>, <code>iss</code> y <code>aud</code>. Cero llamadas de red.</p>
        </details>
        <details class="qa">
          <summary>Solución — d) Tipo de cliente del panel y app de Técnicos de Calle</summary>
          <p><b>Panel de operadores y auditores: cliente pesado (SPA).</b> <b>Usabilidad</b> — tablero interactivo que
          se actualiza sin recargar. <b>Escalabilidad</b> — el armado de la vista lo paga el navegador. <b>Mantenibilidad</b>
          — consume la misma API que el resto de los clientes.</p>
          <p><b>App de Técnicos de Calle: híbrida, con diseño offline-first.</b> No es nativa vs. híbrida lo
          determinante, es el <b>diseño offline</b>: "trabajan en zonas con conectividad inestable".</p>
          <ul>
            <li><b>Disponibilidad</b> — con almacenamiento local, el técnico sigue operando sin señal y sincroniza al recuperar conectividad.</li>
            <li><b>Portabilidad</b> — una sola base de código para Android e iOS, clave con 5 desarrolladores y 4 meses.</li>
            <li><b>Mantenibilidad</b> — un solo equipo la sostiene.</li>
          </ul>
          <p class="mini">Las operaciones que se reenvían al sincronizar deben ser <b>idempotentes</b> (clave
          generada en el dispositivo), para no duplicar comandos ya ejecutados.</p>
        </details>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Antes de entrar</div>
          <p>Si algo de acá no te cerró, está explicado desde cero en el apunte.</p>
          <button class="btn" data-go="p2-fundamentos" type="button">Ir al apunte completo</button>
          <button class="btn" data-go="p1-fundamentos" type="button">Apunte del 1er parcial (SOLID, patrones)</button>
          <button class="btn" data-go="p2-recu-renored" type="button">El otro recu (RenoRed)</button>
        </div>
      `;
    },
  });
})();
