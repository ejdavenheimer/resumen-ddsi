/* ============================================================
   P2 · RECUPERATORIO — RenoRed (drones). Enunciado armado + resuelto.
   Estructura real confirmada contra un recu tomado (BiciMar, 14hs):
   4 SECCIONES INDEPENDIENTES de 100 puntos cada una (Dominio, Arq I,
   Datos, Arq II), mínimo 55 ("Regular") para aprobar CADA una.
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-recu-renored",
    title: "🔥 Recu · RenoRed (drones)",
    tag: "🔥",
    group: "Exámenes reales resueltos (P2)",
    resumen: "El recu con su estructura real: 4 secciones de 100 puntos, independientes, mínimo 55 cada una",
    keywords: ["recuperatorio", "renored", "dron", "drone", "base operativa", "telemetria", "controlador de base", "autoridad aeronautica", "offline", "series de tiempo", "dominio", "patrones", "state", "strategy", "adapter", "solid", "capas", "api rest", "secuencia", "der", "3fn", "desnormalizacion", "metricas", "cola", "idempotencia", "cache", "monolito", "despliegue", "nube", "auditar diagrama", "v f", "webhook", "polling"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Simulacro de recuperatorio</div>
          <h1>RenoRed — entregas con drones</h1>
          <p class="lead">Un contexto real de examen, con el enunciado <b>armado en el molde exacto</b> del
          recuperatorio y resuelto. La estructura está <b>verificada contra un recu real</b> (BiciMar, turno 14hs):
          <b>cuatro secciones de 100 puntos</b>, independientes entre sí.</p>
        </div>

        <div class="callout key no-print-modelo">
          <button class="btn js-print" type="button">Imprimir el recu resuelto (A4)</button>
        </div>

        <div class="callout warn no-print-modelo">
          <div class="callout-title">Leé esto antes: la estructura real del recu</div>
          <p><b>No es 50+50 como el parcial regular.</b> Son <b>4 secciones independientes de 100 puntos cada
          una</b> — Modelado de Dominio, Arquitectura Parte I, Modelado de Datos, Arquitectura Parte II — cada una se
          aprueba y recupera <b>por separado</b>, con un mínimo de <b>55 puntos ("Regular")</b> para aprobar <b>cada
          una</b>. Las cuatro valen lo mismo: no hay "pilares bonus". El contexto de abajo es real; los puntos son una
          reconstrucción fundada sobre ese mismo molde.</p>
          <p class="mini"><b>Reparto de puntos real por sección</b> (el que trae esta página): Dominio 70+30 ·
          Arquitectura I 20+30+30+20 · Datos 60+20+20 · Arquitectura II 16+24+24+36. <b>Resolvé antes de abrir las
          soluciones.</b> 25 minutos por sección, calculando a 100 minutos las 4.</p>
        </div>

        <h2>Contexto general</h2>
        <div class="enunciado">
          <p><b>RenoRed</b> es una plataforma de <b>entregas en el día con drones</b>: los comercios adheridos envían
          regalos y pedidos a domicilios del Área Metropolitana y localidades cercanas. Los drones despegan desde
          <b>bases operativas</b>, entregan el paquete y regresan a su base. La empresa opera y mantiene la flota, y
          la <b>Autoridad Aeronáutica</b>, organismo estatal que regula el uso del espacio aéreo, controla la
          operación. Entre el <b>15/12 y el 6/1 la demanda se multiplica por quince</b>, con picos el 23 y 24/12 y el
          5/1.</p>
          <p>Cada base tiene un <b>Controlador de Base</b> (equipo de cómputo en campo que autoriza despegues y
          aterrizajes) y cada dron reporta su <b>telemetría cada 5 segundos</b> a su base por radio; la base la
          reenvía al sistema central. Las bases <b>periurbanas y rurales tienen conectividad intermitente</b>, con
          cortes de horas durante las tormentas de verano: <b>ningún evento de entrega ni telemetría puede
          perderse</b>, y los <b>drones en vuelo deben poder aterrizar en su base aun sin conexión</b> con el sistema
          central.</p>
        </div>

        <div class="callout key">
          <div class="callout-title">Las cinco frases que deciden casi todas las respuestas</div>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Frase del enunciado</th><th>Qué está pidiendo</th></tr></thead>
            <tbody>
              <tr><td>"la demanda se <b>multiplica por quince</b>" en 3 semanas</td><td><b>Nube + autoescalado</b>. Comprar hardware para el pico sería pagarlo 11 meses al pedo. Argumento de <b>elasticidad y pago por uso</b>.</td></tr>
              <tr><td>"telemetría <b>cada 5 segundos</b>" por dron</td><td><b>Volumen enorme de series de tiempo</b> → base columnar o de series de tiempo, no relacional. Y <b>cola</b> para absorberlo.</td></tr>
              <tr><td>"<b>conectividad intermitente</b>, cortes de horas"</td><td><b>Offline / store-and-forward</b>: cola local en la base, sincronización diferida, idempotencia al reenviar.</td></tr>
              <tr><td>"<b>ningún evento puede perderse</b>"</td><td><b>Cola durable + outbox + ACK posterior + DLQ</b>. Es la frase que pide mensajería asincrónica con garantías.</td></tr>
              <tr><td>"deben poder <b>aterrizar aun sin conexión</b>"</td><td>El <b>Controlador de Base es autónomo</b>: la decisión crítica <b>no puede depender del central</b>. Cliente pesado en el borde, con <b>degradación</b>.</td></tr>
            </tbody>
          </table></div>
          <p class="mini">Y una sexta, implícita: la <b>Autoridad Aeronáutica</b> es un organismo estatal externo que
          "controla la operación". Eso es <b>integración con un tercero que no podés modificar</b> + <b>auditoría</b>
          + probablemente <b>reporte obligatorio de cada vuelo</b>. Es el candidato número uno al punto de
          integración.</p>
        </div>

        <h2>Los tres servicios (así es como lo van a partir)</h2>
        <div class="enunciado">
          <p><b>Servicio I — Gestión de Bases y Flota.</b> Administra la infraestructura y los precios. Cada
          <b>base operativa</b> (nombre, dirección, coordenadas, zona horaria, tipo de zona: urbana, periurbana o
          rural) tiene <b>horarios de operación por día de la semana, con una o más franjas por día</b>, y
          <b>habilitaciones tomadas de un catálogo</b> (vuelo nocturno, carga peligrosa, vuelo sobre zona poblada).
          Posee <b>drones</b> (matrícula única, modelo, autonomía en minutos, carga máxima, estado operativo e
          <b>historial de mantenimientos</b> con fecha, tipo, técnico y descripción). Cada dron tiene uno o más
          <b>baterías</b>, de un <b>tipo definido en un catálogo</b> (con capacidad y ciclos máximos) y con su propia
          cantidad de ciclos usados. La <b>disponibilidad se gestiona por dron</b> (disponible, en vuelo, en
          mantenimiento, fuera de servicio) y <b>debe conocerse el estado que tuvo a lo largo del tiempo</b>, así como
          <b>en qué base estuvo asignado</b> a lo largo del tiempo, si alguna vez se lo reasigna.</p>
          <p>Las <b>tarifas</b> definen el precio por kilómetro y un cargo fijo según el <b>tipo de zona</b> y la
          <b>franja horaria</b> (diurna, nocturna, pico), con <b>vigencia desde-hasta</b> (el hasta es opcional). Hay
          una <b>tarifa general de la red</b> y cada base puede tener <b>tarifas propias, que prevalecen</b>. El área
          comercial <b>puede corregir una tarifa ya cargada manteniendo su identificación</b>.</p>
          <p><b>Servicio II — Gestión de Envíos y Vuelos.</b> Registra <b>reservas</b> de un dron para una ventana
          horaria (pueden vencer sin concretarse) y <b>vuelos de entrega</b>, con o sin reserva previa: comercio,
          destinatario, dron, código de seguimiento, domicilio de entrega, despegue y aterrizaje, kilómetros
          recorridos, tarifa aplicada e importe, junto con la <b>telemetría</b> del vuelo (momento, posición,
          altura, batería restante). Al entregar se solicita el cobro a una <b>pasarela de pagos externa</b> y, si
          falla, se reintenta <b>hasta tres veces conservando el resultado de cada intento</b>. <b>El importe cobrado
          debe poder auditarse tal como se le informó al comercio, incluso años después.</b> Cada vuelo debe
          <b>reportarse a la Autoridad Aeronáutica</b> mediante su API REST, que sólo admite <b>consultas</b> para
          verificar habilitaciones de espacio aéreo (no ofrece webhooks). Rechaza vuelos de comercios suspendidos por
          deuda, y remite mensualmente al consorcio de municipios un reporte de entregas y recaudación por zona.</p>
          <p><b>Servicio III — Gestión de Comercios y Destinatarios.</b> Administra comercios adheridos (CUIT, razón
          social, rubro), sus planes de suscripción con descuento sobre la tarifa, destinatarios y medios de pago
          tokenizados.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">¿Se parece a PaqueRed o a VoltaRed? A los dos — y trae algo nuevo</div>
          <p>El modelado de datos de los dos parciales de 2026 es el <b>mismo molde</b> (catálogos, tarifa con
          vigencia, grupo repetitivo de cobros, FK cruzada entre servicios). En arquitectura, en cambio, cada parcial
          tuvo <b>una</b> variante distinta en dos puntos — y el recu real que se tomó combinó <b>las dos</b> en vez de
          elegir una, además de sumar una variante nueva de la tabla de métricas. Por eso el Punto 4 de esta página
          trae <b>las tres variantes</b> de la tabla de métricas, y el punto final pide <b>sesiones/token y tipo de
          cliente juntos</b>, no uno solo.</p>
        </div>

        <h1 class="sec">Sección 1 · Modelado de Dominio (100 puntos)</h1>

        <h2>1) Documente la solución de diseño del Servicio II (70 puntos)</h2>
        <div class="card">
          <p>Modele el dominio de la operación de vuelo: autorización de despegue y aterrizaje, cálculo del importe y
          reporte a la Autoridad Aeronáutica. Para ello:</p>
          <p><b>a)</b> Documente la solución mediante un diagrama de clases UML. <i>(40 puntos)</i></p>
          <p><b>b)</b> Detalle las decisiones de diseño tomadas, haciendo referencia explícita a: Cualidades de Diseño
          y Atributos de Calidad; Principios SOLID; Utilización de Patrones de Diseño, <b>incluyendo comparación
          contra al menos una propuesta alternativa</b>. <i>(20 puntos)</i></p>
          <p><b>c)</b> Muestre mediante código o pseudocódigo <b>únicamente el método de la capa de servicios</b> que
          procesa una telemetría que informa una posición para un vuelo en estado <b>En Vuelo</b>. No es necesario
          detallar la implementación de los objetos de dominio, repositorios ni integraciones externas que invoque.
          <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) y b): clases, patrones, SOLID y la comparación con una alternativa</summary>
          ${APP.uml(`classDiagram
    class Vuelo {
      -codigoSeguimiento
      -despegue
      -aterrizaje
      -kmRecorridos
      -EstadoVuelo estado
      +autorizarDespegue()
      +registrarAterrizaje()
      +calcularImporte() Importe
      +cambiarEstado(EstadoVuelo)
    }
    class EstadoVuelo {
      <<interface>>
      +autorizarDespegue(Vuelo)
      +registrarAterrizaje(Vuelo)
      +procesarTelemetria(Vuelo, Telemetria)
      +puedeCancelar() bool
    }
    class Planificado
    class EnVuelo
    class Entregado
    class Abortado
    class CalculoTarifa {
      <<interface>>
      +calcular(Vuelo) Importe
    }
    class TarifaPorZona
    class TarifaNocturna
    class TarifaPico
    class Descuento {
      <<interface>>
      +aplicar(Importe) Importe
    }
    class DescuentoPorPlan
    class RecargoPorClima
    class ReporteOrganismo {
      <<interface>>
      +reportar(Vuelo)
    }
    class AdapterAutoridadAeronautica
    class Dron {
      -matricula
      -autonomiaMinutos
      -cargaMaximaKg
      +puedeVolar(Vuelo) bool
    }
    class Bateria {
      -ciclosUsados
      +estaApta() bool
    }
    class ControladorBase {
      +autorizar(Vuelo) bool
      +encolarSiSinConexion(Evento)
    }
    EstadoVuelo <|.. Planificado
    EstadoVuelo <|.. EnVuelo
    EstadoVuelo <|.. Entregado
    EstadoVuelo <|.. Abortado
    Vuelo --> EstadoVuelo : state
    CalculoTarifa <|.. TarifaPorZona
    CalculoTarifa <|.. TarifaNocturna
    CalculoTarifa <|.. TarifaPico
    Vuelo --> CalculoTarifa : strategy
    Descuento <|.. DescuentoPorPlan
    Descuento <|.. RecargoPorClima
    CalculoTarifa --> Descuento : decorator
    ReporteOrganismo <|.. AdapterAutoridadAeronautica
    Vuelo --> ReporteOrganismo
    Dron "1" --> "1..*" Bateria
    Vuelo --> Dron
    ControladorBase --> Vuelo`, "Dominio del vuelo")}

          <h3>Los patrones, con la justificación que se corrige</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Patrón</th><th>Dónde</th><th>Por qué, atado al enunciado</th></tr></thead>
            <tbody>
              <tr><td><b>State</b></td><td><code>EstadoVuelo</code></td><td>El vuelo <b>cambia de comportamiento</b> según su estado: planificado puede despegar, en vuelo sólo puede aterrizar, abortar o procesar telemetría de forma distinta, entregado no puede nada. Sin State, esto es un <code>switch</code> gigante repetido en cada método. Lo mismo vale para el estado del <b>dron</b>.</td></tr>
              <tr><td><b>Strategy</b></td><td><code>CalculoTarifa</code></td><td>El precio se calcula <b>distinto</b> según tipo de zona y franja horaria. Agregar una franja nueva es <b>agregar una clase</b>, no modificar el cálculo: eso es OCP.</td></tr>
              <tr><td><b>Decorator</b></td><td><code>Descuento</code> / <code>RecargoPorClima</code></td><td>Los ajustes sobre el importe se <b>combinan</b>: descuento por plan más recargo por clima más lo que venga. Con herencia harías una clase por combinación; con Decorator los envolvés en cadena.</td></tr>
              <tr><td><b>Adapter</b></td><td><code>AdapterAutoridadAeronautica</code></td><td><b>El patrón estrella de este enunciado.</b> La API del organismo "no puede modificarse" y habla su propio formato. El Adapter traduce entre tu dominio y el de ellos, y el resto del sistema depende de la <b>interfaz</b> <code>ReporteOrganismo</code>, no del organismo.</td></tr>
              <tr><td><b>Command</b></td><td>Órdenes al dron</td><td>Despegar, aterrizar y abortar como objetos permite <b>encolarlas</b> — justo lo que necesita el Controlador de Base cuando no hay conexión — y registrarlas para auditoría.</td></tr>
              <tr><td><b>Observer</b></td><td>Telemetría</td><td>Cada lectura dispara varios interesados (tablero, alertas, estadísticas) que <b>no se conocen entre sí</b>. Agregar un consumidor nuevo no toca al emisor.</td></tr>
              <tr><td><b>Template Method</b></td><td>Proceso de autorización</td><td>Los pasos son siempre los mismos (verificar habilitación, batería, clima, espacio aéreo) pero alguno varía según el tipo de zona. El esqueleto queda fijo y se redefine el paso que cambia.</td></tr>
            </tbody>
          </table></div>

          <div class="callout key">
            <div class="callout-title">La comparación con una alternativa, que ahora piden explícita</div>
            <p>No alcanza con nombrar Strategy: hay que decir <b>contra qué lo comparaste</b>. <i>"Para
            <code>CalculoTarifa</code> evalué dos alternativas: (A) <b>subclases de Vuelo</b> por tipo de zona
            (<code>VueloUrbano</code>, <code>VueloRural</code>), y (B) <b>Strategy</b> con una interfaz
            <code>CalculoTarifa</code> inyectada en Vuelo. Descarté (A) porque la zona <b>no cambia qué es</b> un
            vuelo — es un dato que varía, no un tipo distinto —, y con subclases cualquier combinación nueva de zona
            y franja exigiría una clase por combinación. Elegí (B) porque agregar una tarifa nueva es agregar una
            clase, sin tocar <code>Vuelo</code> (OCP), y porque <code>Vuelo</code> puede cambiar de estrategia en
            tiempo de ejecución si la zona del domicilio se recalcula."</i></p>
          </div>

          <p class="mini"><b>Qué NO poner:</b> <b>Singleton</b> salvo que lo pidan — se descuenta más de lo que suma,
          porque esconde dependencias y complica las pruebas. Y <b>Composite</b> sólo si hay una jerarquía todo-parte
          real (acá no la hay: base → dron → batería es composición simple, no recursiva).</p>

          <h3>SOLID aplicado a este dominio</h3>
          <ul>
            <li><b>SRP:</b> <code>Vuelo</code> no calcula tarifas ni habla con el organismo. Delega. Una clase, una razón para cambiar.</li>
            <li><b>OCP:</b> una franja horaria nueva o un descuento nuevo se agregan con una clase, <b>sin tocar</b> el código existente. Eso lo habilitan Strategy y Decorator.</li>
            <li><b>LSP:</b> cualquier <code>EstadoVuelo</code> se puede usar donde se espera uno; ninguno rompe el contrato lanzando excepciones inesperadas.</li>
            <li><b>ISP:</b> <code>ReporteOrganismo</code> expone sólo <code>reportar()</code>, no la API entera del organismo.</li>
            <li><b>DIP:</b> <code>Vuelo</code> depende de la <b>interfaz</b> <code>ReporteOrganismo</code>, no de <code>AdapterAutoridadAeronautica</code>. Por eso se puede probar sin el organismo real.</li>
          </ul>
          <p class="mini"><b>Entidad vs. value object:</b> <code>Vuelo</code> y <code>Dron</code> son <b>entidades</b>
          (tienen identidad: dos vuelos con los mismos datos son vuelos distintos). <code>Importe</code>,
          <code>Coordenada</code> y <code>Dirección</code> son <b>value objects</b>: se comparan por valor, son
          inmutables y no llevan id.</p>
        </details>
        <details class="qa">
          <summary>Solución — c) el método de la capa de servicios</summary>
          <p>Pide <b>sólo</b> el método que procesa la telemetría — no la implementación de <code>Vuelo</code> ni del
          repositorio. Se muestra la orquestación, delegando el comportamiento específico al estado:</p>
          ${APP.code(`// Capa de SERVICIOS (no es el dominio ni el repositorio)
class ServicioDeTelemetria {

    RepositorioVuelos repositorioVuelos;      // interfaz, inyectada
    ServicioAlertas servicioAlertas;          // interfaz, inyectada

    void procesarTelemetria(String codigoSeguimiento, Telemetria telemetria) {

        Vuelo vuelo = repositorioVuelos.buscarPorCodigo(codigoSeguimiento);
        if (vuelo == null) {
            throw new VueloNoEncontradoException(codigoSeguimiento);
        }

        // Delega en el ESTADO actual: "En Vuelo" sabe qué hacer con una
        // posición; "Disponible" haría otra cosa (detectar robo); etc.
        // Esto es lo que evita un switch gigante acá.
        vuelo.procesarTelemetria(telemetria);

        repositorioVuelos.guardar(vuelo);
    }
}`, { label: "Capa de servicios — sin detalle de dominio ni de persistencia" })}
          <p class="mini"><b>Por qué conviene así:</b> el método es corto porque <b>delega</b> en
          <code>vuelo.procesarTelemetria()</code>, que es polimórfico según el <code>EstadoVuelo</code> — ahí adentro
          está la lógica de "si sale de la zona habilitada, limitar velocidad y avisar" o "si informa movimiento sin
          haber despegado, posible robo", no acá. Mostrar la capa de servicios <b>sin</b> esa lógica es exactamente lo
          que el enunciado pide.</p>
        </details>

        <h2>2) Dado el siguiente diagrama propuesto para Servicio II, responda Sí/No (30 puntos)</h2>
        <div class="card">
          <p>El equipo de desarrollo propuso el siguiente diagrama de clases para calcular y cobrar un vuelo.
          Responda Sí o No y justifique brevemente (1 o 2 renglones), haciendo referencia a cualidades de diseño,
          principios o patrones según corresponda <i>(10 puntos cada inciso)</i>:</p>
          ${APP.uml(`classDiagram
    class Vuelo {
      -id
      -zona
      -km
      +calcularImporte() Importe
      +cobrar()
      +generarReporteMensualOrganismo(mes) Reporte
    }
    class VueloUrbano
    class VueloPeriurbano
    class VueloRural
    class ClienteAutoridadAeronauticaRest {
      +reportar(json) RespuestaHttp
    }
    Vuelo <|-- VueloUrbano
    Vuelo <|-- VueloPeriurbano
    Vuelo <|-- VueloRural
    Vuelo --> ClienteAutoridadAeronauticaRest`, "Propuesta a auditar")}
          <p><b>a)</b> ¿Es adecuado modelar las distintas zonas mediante subclases de Vuelo?</p>
          <p><b>b)</b> ¿Es adecuado que Vuelo dependa directamente de ClienteAutoridadAeronauticaRest para reportar?</p>
          <p><b>c)</b> ¿Es correcto que la generación del reporte mensual al organismo sea responsabilidad de Vuelo?</p>
        </div>
        <details class="qa">
          <summary>Solución — las tres son NO, y por motivos distintos</summary>
          <p><b>a) NO.</b> La zona <b>no cambia qué es</b> un vuelo — es un dato que varía, no un tipo distinto. Un
          vuelo urbano y uno rural se comportan igual en todo salvo en <b>cómo se calcula el precio</b>. Modelarlo con
          subclases obliga a crear una clase nueva por cada combinación futura (zona × franja × lo que venga) y
          <b>mezcla</b> identidad con comportamiento variable. Corresponde <b>Strategy</b>: una interfaz
          <code>CalculoTarifa</code> inyectada en <code>Vuelo</code>, no una jerarquía de herencia. Es el mismo error
          que usar herencia donde la relación real es "tiene un comportamiento que varía", no "es un tipo distinto".</p>
          <p><b>b) NO.</b> Viola <b>DIP</b>: <code>Vuelo</code>, que es dominio, depende de una clase
          <b>concreta</b> de infraestructura (un cliente REST). Si cambia el organismo o su API, hay que tocar el
          dominio. Corresponde que <code>Vuelo</code> dependa de una <b>interfaz</b> propia
          (<code>ReporteOrganismo</code>) y que <code>ClienteAutoridadAeronauticaRest</code> la implemente como un
          <b>Adapter</b> en la capa de integración.</p>
          <p><b>c) NO.</b> Viola <b>SRP</b>: generar un reporte mensual agregado para un tercero <b>no es una
          responsabilidad de un vuelo individual</b> — un vuelo no tiene por qué saber sumar la recaudación de un mes
          entero. Esa lógica de agregación pertenece a un servicio de aplicación (o a un componente de reportes) que
          consulta varios vuelos, no a la entidad <code>Vuelo</code>.</p>
          <p class="mini"><b>El patrón del punto, para cualquier variante:</b> dan un diagrama con <b>tres errores
          distintos</b> — uno de herencia mal usada (debería ser Strategy/composición), uno de dependencia directa a
          un detalle técnico (viola DIP, falta un Adapter) y uno de responsabilidad mal puesta (viola SRP). Es el
          mismo trío de trampas que auditar un DER por normalización, pero aplicado a un diagrama de clases.</p>
        </details>

        <h1 class="sec">Sección 2 · Arquitectura Parte I (100 puntos)</h1>

        <h2>1) Verdadero o falso — sin justificar (20 puntos)</h2>
        <div class="card">
          <p>Indicar con una cruz si cada afirmación es Verdadera o Falsa. No se requiere justificación <i>(5 puntos
          cada ítem)</i>.</p>
          <p><b>A.</b> Que un Controlador de Base se haya autenticado correctamente contra el sistema central es
          condición suficiente para que pueda autorizar despegues en cualquier base de la red.</p>
          <p><b>B.</b> Si el Servicio III publica el evento "Comercio suspendido por deuda" en un broker de
          mensajería, puede incorporarse un nuevo consumidor (por ejemplo, un servicio de cobranzas) sin modificar el
          Servicio III.</p>
          <p><b>C.</b> Dado que distintos empleados acceden a varios sistemas internos de la empresa, conviene que
          cada sistema mantenga su propio registro de usuarios y contraseñas, para que una falla en uno no afecte a
          los demás.</p>
          <p><b>D.</b> Si el Controlador de Base reenvía los eventos acumulados al restablecerse la conexión, el
          sistema central necesita identificar unívocamente cada evento para poder descartar los que ya procesó.</p>
        </div>
        <details class="qa">
          <summary>Solución — A: Falso · B: Verdadero · C: Falso · D: Verdadero</summary>
          <p><b>A. Falso.</b> Autenticarse es sólo <b>"¿quién sos?"</b>. Que esté <b>autorizado</b> a autorizar
          despegues en <b>esa</b> base específica es otra verificación — un Controlador puede estar autenticado y
          aun así no tener permiso sobre una base que no es la suya. Confundir autenticación con autorización es la
          trampa clásica.</p>
          <p><b>B. Verdadero.</b> Es la ventaja central de <b>pub/sub</b>: el publicador no conoce a sus
          consumidores. Agregar uno nuevo (cobranzas) es suscribirlo al evento existente, <b>sin tocar</b> el Servicio
          III que lo publica. Cumple OCP a nivel de integración.</p>
          <p><b>C. Falso</b> — y es la contratrampa del grupo. Mantener registros de usuarios <b>duplicados</b> por
          sistema es peor, no mejor: hay que sincronizarlos a mano, quedan desactualizados entre sí y un empleado dado
          de baja puede seguir activo en un sistema que no se actualizó. Lo correcto es <b>centralizar</b> la
          identidad (un IDM/SSO) para que un alta o una baja tenga efecto en todos los sistemas a la vez.</p>
          <p><b>D. Verdadero.</b> El broker entrega <b>al menos una vez</b>; si el Controlador reenvía algo que ya
          había llegado, el central necesita una <b>clave de idempotencia</b> por evento para descartar el
          duplicado y no procesar dos veces la misma telemetría o el mismo vuelo.</p>
        </details>

        <h2>2) Integración con conectividad intermitente (30 puntos)</h2>
        <div class="card">
          <p>Considerando la conectividad intermitente de las bases y de los drones:</p>
          <p><b>a)</b> Diseñe el flujo de integración mediante el cual los eventos de despegue, aterrizaje y la
          telemetría generados en campo llegan al sistema central y quedan disponibles para el Servicio II. Indique
          quién inicia cada comunicación, cómo se preservan los eventos durante un corte y cómo se reanuda su envío
          al restablecerse la conexión. <i>(20 puntos)</i></p>
          <p><b>b)</b> ¿Qué lógica e información deberían residir en el Controlador de Base para que los drones
          puedan aterrizar sin conexión con el sistema central? ¿Cómo y con qué frecuencia se mantendría actualizada
          esa información? Justifique en términos de atributos de calidad. <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) el flujo completo</summary>
          ${APP.uml(`flowchart LR
    D["Dron<br/>telemetria cada 5s por radio"] --> CB["Controlador de Base"]
    CB -->|"1. agrupa por lote<br/>y guarda en BD local"| LDB[("BD local<br/>del Controlador")]
    CB -->|"2. si hay red:<br/>HTTPS + Idempotency-Key"| ING["Ingesta central"]
    ING -->|"3. guarda + outbox"| DB[("BD Servicio II")]
    ING -->|"4. publica"| BR{{"«broker»<br/>cola eventos"}}
    BR --> CONS["Consumidores<br/>(disponibilidad, alertas)"]
    LDB -.->|"si NO hay red:<br/>queda pendiente"| LDB
    LDB -->|"al reconectar:<br/>reenvia en orden,<br/>misma clave"| CB`, "Store-and-forward: base → central")}
          <ol>
            <li><b>Quién inicia:</b> siempre el <b>Controlador de Base</b> hacia el central — nunca al revés. El central no le "pide" datos a una base que puede estar sin red.</li>
            <li><b>Mientras hay conexión:</b> el Controlador agrupa las lecturas de los 5 segundos en <b>lotes</b> (no manda una por una) y las envía por HTTPS, cada una con una <b>clave de idempotencia</b> generada en el dispositivo.</li>
            <li><b>Durante un corte:</b> el Controlador <b>no descarta nada</b>: guarda cada evento en su <b>base de datos local</b>, en orden, marcado como pendiente de envío.</li>
            <li><b>Al reconectar:</b> reenvía los pendientes <b>en el mismo orden</b> en que se generaron, con sus claves originales. El central, al recibir una clave que ya procesó, la <b>descarta</b> sin duplicar (idempotencia otra vez).</li>
          </ol>
          <p class="mini"><b>Lo que no se acepta acá:</b> una llamada <b>sincrónica</b> que, si falla, <b>descarta el
          evento</b> y sólo registra el error en un log local. Eso viola directamente "ningún evento puede
          perderse" — el log no es persistencia recuperable, es sólo un rastro para humanos.</p>
        </details>
        <details class="qa">
          <summary>Solución — b) qué debe residir en el Controlador</summary>
          <p>El Controlador necesita, <b>cacheado localmente</b>, todo lo que hace falta para decidir <b>sin
          preguntarle a nadie</b>:</p>
          <ul>
            <li>Las <b>habilitaciones vigentes</b> de su base (vuelo nocturno, carga peligrosa, zona poblada).</li>
            <li>El <b>estado y la autonomía</b> de cada dron asignado a esa base, y el estado de sus baterías.</li>
            <li>Las <b>reglas de autorización</b> mismas (el algoritmo, no sólo los datos): verificar habilitación, batería y clima antes de autorizar un despegue o aterrizaje.</li>
          </ul>
          <p><b>Cómo se mantiene actualizada:</b> el central le <b>empuja</b> (o el Controlador <b>consulta</b>
          periódicamente, cada pocos minutos, cuando hay conexión) los cambios a esos datos — una habilitación nueva,
          un dron reasignado. <b>No hace falta que sea instantáneo</b>: una demora de minutos en enterarse de una
          habilitación nueva es aceptable, porque lo crítico (autorizar en el momento) ya está resuelto localmente.</p>
          <p><b>Atributos de calidad:</b> <b>Disponibilidad</b> — el Controlador sigue operando durante el corte,
          porque no depende del central para la decisión crítica. <b>Consistencia eventual</b> — se acepta que la
          copia local esté unos minutos desactualizada, a cambio de poder operar sin red. Es el mismo trade-off de una
          réplica de lectura: se resigna "siempre al día" por "siempre disponible".</p>
        </details>

        <h2>3) Auditar tres decisiones de una consultora externa (30 puntos)</h2>
        <div class="card">
          <p>Una consultora externa presentó una propuesta inicial para RenoRed. Para cada decisión, indique si es
          adecuada o no y justifique brevemente <i>(10 puntos cada una)</i>:</p>
          <p><b>D1.</b> Los Controladores de Base envían cada evento de despegue o aterrizaje mediante una llamada
          REST sincrónica al Servicio II; si la llamada falla, el evento se descarta y se registra el error en un log
          local.</p>
          <p><b>D2.</b> El reporte mensual al consorcio de municipios se genera y remite mediante una tarea
          programada, sin intervención de los usuarios.</p>
          <p><b>D3.</b> La restricción de que un técnico de mantenimiento sólo opere drones de su zona se resuelve
          ocultando, en la aplicación del técnico, los drones de otras zonas.</p>
        </div>
        <details class="qa">
          <summary>Solución — D1 NO, D2 SÍ, D3 NO</summary>
          <p><b>D1. NO es adecuada.</b> Es exactamente la decisión que <b>viola</b> "ningún evento puede perderse":
          una llamada sincrónica que descarta el evento ante una falla de red es garantía de pérdida de datos en
          cuanto haya un corte de horas, que el propio enunciado dice que va a pasar. Un log local no es
          recuperación: es sólo evidencia de que algo se perdió. Corresponde <b>asincronía con store-and-forward</b>
          (punto 2a).</p>
          <p><b>D2. SÍ es adecuada.</b> Un reporte periódico que no depende de que un usuario lo dispare es
          exactamente lo que es una <b>tarea programada (cron)</b>: se ejecuta sola, a una hora fija, sin que nadie
          tenga que acordarse de pedirlo.</p>
          <p><b>D3. NO es adecuada.</b> Ocultar algo en la interfaz es una medida de <b>usabilidad</b>, no de
          <b>seguridad</b>. Cualquiera que llame directo a la API (sin pasar por esa pantalla) podría operar drones de
          otra zona. La autorización por zona tiene que <b>validarse en el servidor</b>, en cada pedido — por
          ejemplo, con un claim <code>zona</code> en el token y una verificación explícita antes de ejecutar el
          comando, nunca confiando en que el cliente no muestre la opción.</p>
        </details>

        <h2>4) Webhook vs. polling, con argumento económico (20 puntos)</h2>
        <div class="card">
          <p>La pasarela de pagos ofrece el endpoint <code>GET /pagos/{id}</code> para consultar el estado de un
          cobro, y <b>cobra un cargo por cada 10 consultas</b> que recibe. Además, acepta cualquier otra forma de
          comunicación que se mantenga simple, basada en llamadas REST. ¿Cómo debería el Servicio II enterarse de que
          un cobro fue confirmado? Indique quién inicia la comunicación, qué interfaz debe exponer el sistema (método,
          recurso e información recibida), qué procesamiento realiza a continuación y qué ocurre si la misma
          confirmación se recibe dos veces. Compárelo con el mecanismo que propondría para las alertas del servicio
          meteorológico externo, que sólo admite consultas.</p>
        </div>
        <details class="qa">
          <summary>Solución — webhook para la pasarela, polling para el meteorológico</summary>
          <h3>Pasarela de pagos: webhook</h3>
          <p>"Acepta cualquier otra forma de comunicación basada en REST" es la pista: la pasarela puede <b>llamar a
          RenoRed</b> en vez de que RenoRed la consulte. Eso es un <b>webhook</b>.</p>
          <ul>
            <li><b>Quién inicia:</b> la <b>pasarela</b>, no RenoRed. Se invierte el sentido habitual del cliente.</li>
            <li><b>Interfaz que expone RenoRed:</b> <code>POST /webhooks/pagos</code>, que recibe <code>id_vuelo</code> (o una referencia equivalente), el <code>estado</code> del cobro y una <b>firma</b> para verificar que el llamado viene realmente de la pasarela.</li>
            <li><b>Procesamiento:</b> valida la firma, busca el vuelo por la referencia, y si el estado es "confirmado", marca el cobro como exitoso.</li>
            <li><b>Si llega dos veces:</b> idempotencia otra vez — una clave única (el <code>id_vuelo</code>, por ejemplo) con restricción UNIQUE evita procesar el mismo cobro dos veces.</li>
          </ul>
          <p class="mini"><b>El argumento económico, que es lo que pide la pregunta:</b> si RenoRed <b>consultara</b>
          (polling) cada pocos segundos el estado de cada cobro pendiente, pagaría un cargo cada 10 consultas —
          multiplicado por miles de vuelos en temporada, eso es un costo que <b>crece con el tráfico sin necesidad</b>.
          El webhook es <b>gratis</b> en comparación: la pasarela avisa <b>una sola vez</b>, cuando realmente cambia
          el estado. No es sólo una decisión de arquitectura más elegante: es la que no te cobran de más por
          preguntar.</p>
          <h3>Servicio meteorológico: polling, porque no hay otra opción</h3>
          <p>Acá <b>no hay elección</b>: el servicio "sólo admite consultas". No ofrece webhook, así que RenoRed tiene
          que <b>preguntar</b> periódicamente (por ejemplo, cada 15-30 minutos) si hay alertas de viento o tormenta
          para cada zona con bases. Como no cobra por consulta (a diferencia de la pasarela), el único costo es el de
          la propia llamada, y conviene cachear la respuesta el tiempo que dure su validez.</p>
          <p class="mini"><b>La comparación que cierra el punto:</b> <i>"uso webhook con la pasarela porque ella
          puede empujarme el resultado y cada consulta mía tiene costo; uso polling con el meteorológico porque no me
          da otra opción, y lo hago con la frecuencia mínima que el caso de uso tolera, para no generar carga
          innecesaria."</i></p>
        </details>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Si también preguntan por capas, API REST o el diagrama de secuencia</div>
          <p>Son preguntas que aparecieron en otras variantes del recu y conviene tener resueltas igual, aunque esta
          vez no sumen puntos propios:</p>
        </div>
        <details class="qa">
          <summary>Extra — Capas y responsabilidades</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Capa</th><th>Qué va</th><th>Qué NO va</th></tr></thead>
            <tbody>
              <tr><td><b>Presentación</b></td><td>Web, app móvil, panel, y la interfaz del Controlador de Base</td><td>Reglas de negocio. Validar en el cliente es por comodidad; <b>se revalida en el servidor</b></td></tr>
              <tr><td><b>Servicios / API</b></td><td>Endpoints REST, autenticación, validación de entrada, traducción a objetos del dominio</td><td>Cálculos de tarifa ni decisiones de autorización</td></tr>
              <tr><td><b>Dominio</b></td><td><code>Vuelo</code>, <code>Dron</code>, estados, estrategias de tarifa</td><td>SQL, HTTP, nombres de tablas. No sabe que existe una base</td></tr>
              <tr><td><b>Persistencia</b></td><td>Repositorios y DAO, el ORM, las consultas</td><td>Reglas de negocio metidas en un <code>SELECT</code></td></tr>
              <tr><td><b>Integración</b></td><td>Adapters a la Autoridad Aeronáutica y a la pasarela de pagos</td><td>Que el dominio conozca el formato del tercero</td></tr>
            </tbody>
          </table></div>
          <p><b>La regla:</b> las dependencias apuntan <b>hacia adentro</b>. El dominio no conoce a nadie; la
          persistencia y la integración <b>implementan interfaces que define el dominio</b> (DIP).</p>
        </details>
        <details class="qa">
          <summary>Extra — API REST del Servicio I</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Método</th><th>Ruta</th><th>Qué hace</th><th>Respuesta</th></tr></thead>
            <tbody>
              <tr><td>GET</td><td><code>/bases?zona=rural</code></td><td>Lista bases, filtrada y paginada</td><td>200</td></tr>
              <tr><td>GET</td><td><code>/bases/{id}/drones?estado=disponible</code></td><td>Drones de la base</td><td>200</td></tr>
              <tr><td>POST</td><td><code>/bases</code></td><td>Alta de base</td><td><b>201</b> + <code>Location</code></td></tr>
              <tr><td>PATCH</td><td><code>/drones/{id}/estado</code></td><td>Cambia sólo el estado</td><td>200 · <b>409</b> si la transición es inválida</td></tr>
            </tbody>
          </table></div>
          <p class="mini">Sustantivos en plural, el verbo lo pone el método HTTP, jerarquía por la ruta cuando el
          recurso es hijo, filtros por query string. <b>POST</b> no es idempotente: por eso lleva
          <code>Idempotency-Key</code> cuando crea algo que no se puede duplicar.</p>
        </details>
        <details class="qa">
          <summary>Extra — Diagrama de secuencia de un vuelo completo</summary>
          ${APP.uml(`sequenceDiagram
    participant C as Comercio
    participant API as Servicio II
    participant CB as Controlador de Base
    participant D as Dron
    participant BR as Broker
    participant AA as Autoridad Aeronautica
    C->>API: POST /vuelos (envio)
    API->>API: valida y reserva dron
    API-->>C: 201 Created (codigo seguimiento)
    API->>CB: orden de despegue
    CB->>CB: verifica habilitacion, bateria, clima
    Note over CB: decision LOCAL, no depende del central
    CB->>D: autoriza despegue
    loop cada 5 segundos
      D->>CB: telemetria (radio)
    end
    CB->>API: lote de telemetria (si hay red)
    Note over CB,API: sin red, encola local y reenvia despues
    D->>CB: solicita aterrizaje
    CB->>D: autoriza aterrizaje
    CB->>API: vuelo finalizado (idempotente)
    API->>API: congela tarifa aplicada
    API->>BR: publica VueloFinalizado (outbox)
    BR->>AA: reporte (worker, reintentos)
    AA-->>BR: ACK`, "Secuencia de un vuelo")}
        </details>

        <h1 class="sec">Sección 3 · Modelado de Datos (100 puntos)</h1>

        <h2>1) Diseñe el modelo de datos del Servicio I (60 puntos)</h2>
        <div class="card">
          <p>Indique los supuestos que considere necesarios y justifique las decisiones más importantes en formato de
          viñetas, con un renglón como máximo por justificación.</p>
        </div>
        <details class="qa">
          <summary>Solución — DER del Servicio I</summary>
          ${APP.uml(`erDiagram
    TIPO_ZONA ||--o{ BASE_OPERATIVA : clasifica
    BASE_OPERATIVA ||--|{ HORARIO_OPERACION : "tiene (1,N)"
    BASE_OPERATIVA ||--o{ BASE_HABILITACION : posee
    HABILITACION ||--o{ BASE_HABILITACION : "se otorga en"
    BASE_OPERATIVA ||--|{ DRON : "aloja (1,N)"
    BASE_OPERATIVA ||--|{ ASIGNACION_DRON : "historiza (1,N)"
    DRON ||--|{ ASIGNACION_DRON : "historiza (1,N)"
    DRON ||--o{ MANTENIMIENTO : recibe
    DRON ||--|{ BATERIA : "equipa (1,N)"
    TIPO_BATERIA ||--o{ BATERIA : clasifica
    DRON ||--|{ ESTADO_DRON : "historiza (1,N)"
    BASE_OPERATIVA ||--o{ TARIFA : "define propia (0,N)"
    TIPO_ZONA ||--o{ TARIFA : "se tarifa por"
    FRANJA_HORARIA ||--o{ TARIFA : aplica
    TIPO_ZONA {
      int id_tipo_zona PK
      string nombre "UNIQUE NOT NULL - URBANA, PERIURBANA, RURAL"
    }
    BASE_OPERATIVA {
      int id_base PK
      int id_tipo_zona FK "NOT NULL"
      string nombre "NOT NULL"
      string calle "NOT NULL - direccion EMBEBIDA"
      string localidad "NOT NULL"
      decimal latitud "DECIMAL(9,6) NOT NULL"
      decimal longitud "DECIMAL(9,6) NOT NULL"
      string zona_horaria "NOT NULL - IANA"
      string estado "CHECK (ACTIVA, INACTIVA, EN_OBRA)"
    }
    HORARIO_OPERACION {
      int id_horario PK
      int id_base FK "NOT NULL"
      int dia_semana "CHECK (1..7) NOT NULL"
      time hora_desde "NOT NULL"
      time hora_hasta "NOT NULL"
    }
    HABILITACION {
      int id_habilitacion PK
      string nombre "UNIQUE NOT NULL - VUELO_NOCTURNO, CARGA_PELIGROSA, ZONA_POBLADA"
    }
    BASE_HABILITACION {
      int id_base PK "y FK"
      int id_habilitacion PK "y FK"
      date vigente_desde "NOT NULL"
      date vigente_hasta "NULL - habilitacion abierta"
    }
    DRON {
      int id_dron PK
      string matricula "UNIQUE NOT NULL - clave natural"
      string modelo "NOT NULL"
      int autonomia_minutos "NOT NULL"
      decimal carga_maxima_kg "NOT NULL"
      string estado_operativo "CHECK (OPERATIVO, EN_REPARACION, BAJA)"
    }
    ASIGNACION_DRON {
      int id_asignacion PK
      int id_dron FK "NOT NULL"
      int id_base FK "NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es la asignacion vigente"
    }
    MANTENIMIENTO {
      int id_mantenimiento PK
      int id_dron FK "NOT NULL"
      datetime fecha "NOT NULL"
      string tipo "CHECK (PREVENTIVO, CORRECTIVO) NOT NULL"
      string tecnico "NOT NULL"
      string descripcion
    }
    TIPO_BATERIA {
      int id_tipo_bateria PK
      string codigo "UNIQUE NOT NULL"
      decimal capacidad_wh "NOT NULL"
      int ciclos_maximos "NOT NULL"
    }
    BATERIA {
      int id_bateria PK
      string nro_serie "UNIQUE NOT NULL"
      int id_dron FK "NOT NULL"
      int id_tipo_bateria FK "NOT NULL"
      int ciclos_usados "NOT NULL DEFAULT 0 - propio de la bateria"
      string estado "CHECK (EN_USO, EN_CARGA, DESCARTADA)"
    }
    ESTADO_DRON {
      int id_estado PK
      int id_dron FK "NOT NULL"
      string disponibilidad "CHECK (DISPONIBLE, EN_VUELO, EN_MANTENIMIENTO, FUERA_SERVICIO) NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es el estado vigente"
    }
    FRANJA_HORARIA {
      int id_franja PK
      string nombre "UNIQUE NOT NULL - DIURNA, NOCTURNA, PICO"
    }
    TARIFA {
      int id_tarifa PK
      int id_base FK "NULL - si es NULL es la tarifa GENERAL de la red"
      int id_tipo_zona FK "NOT NULL"
      int id_franja FK "NOT NULL"
      decimal precio_km "NOT NULL"
      decimal cargo_fijo "NOT NULL"
      date vigente_desde "NOT NULL"
      date vigente_hasta "NULL - vigencia abierta"
    }`, "Servicio I — Bases y Flota")}

          <h3>Supuestos</h3>
          <ul>
            <li>Un dron puede <b>reasignarse</b> entre bases, y hay que conocer en cuál estuvo en cada momento.</li>
            <li>El técnico del mantenimiento se guarda como dato en el Servicio I; no se referencia con FK a otro servicio.</li>
            <li>No puede haber dos tarifas vigentes a la vez para la misma base, tipo de zona y franja.</li>
          </ul>

          <h3>Justificaciones (una línea cada una)</h3>
          <ul>
            <li><b>ASIGNACION_DRON con desde/hasta</b> — el enunciado pide conocer en qué base estuvo cada dron a lo largo del tiempo: una FK simple <code>DRON.id_base</code> sólo guardaría la asignación actual.</li>
            <li><b>ESTADO_DRON con desde/hasta</b> — igual razón, pero para la disponibilidad: una sola columna <code>estado</code> se sobrescribe y pierde la historia.</li>
            <li><b>HORARIO_OPERACION es entidad propia</b> — "una o más franjas por día": una sola columna no alcanza.</li>
            <li><b>Habilitaciones en catálogo + tabla intermedia con vigencia</b> — es N:M (una base tiene varias) y cada habilitación otorgada vence y se renueva: la vigencia es un atributo de <b>la relación</b>, no de la habilitación.</li>
            <li><b>matricula UNIQUE con PK subrogada</b> — si la matrícula se corrige, no hay que propagar el cambio a todas las FK.</li>
            <li><b>TARIFA con id_base NULL = tarifa general</b> — una sola entidad resuelve general y propias, sin duplicar estructura.</li>
            <li><b>Sin FK a otros servicios</b> — cada servicio tiene su propia base.</li>
          </ul>
        </details>

        <h2>2) Dado el siguiente diagrama para Servicio II, responda Sí/No (20 puntos)</h2>
        <div class="card">
          <p>Responda Sí o No y justifique brevemente (1 o 2 renglones) cada inciso <i>(5 puntos cada uno)</i>. El DER
          tiene <code>VUELO</code> con <code>id_dron FK</code>, <code>tipo_dron VARCHAR(30)</code>,
          <code>autonomia_minutos INT</code> (ambos derivables de <code>id_dron</code>), <code>despegue</code>,
          <code>aterrizaje NOT NULL</code>, <code>km_recorridos NOT NULL</code>, <code>importe NOT NULL</code>,
          <code>cobro_intento1_fecha</code>, <code>cobro_intento1_resultado</code>, <code>cobro_intento2_…</code>,
          <code>cobro_intento3_…</code>.</p>
          <p><b>a)</b> Si el área operativa corrige la autonomía de un modelo de dron, ¿alcanza con actualizar un único registro de este servicio?</p>
          <p><b>b)</b> ¿Es adecuado que VUELO tenga claves foráneas hacia DRON y hacia COMERCIO (del Servicio III)?</p>
          <p><b>c)</b> ¿Es correcto que aterrizaje, km_recorridos e importe se definan como NOT NULL?</p>
        </div>
        <details class="qa">
          <summary>Solución</summary>
          <p><b>a) NO.</b> <code>tipo_dron</code> y <code>autonomia_minutos</code> están <b>duplicados</b>: ya son
          derivables a través de <code>id_dron</code> hacia el Servicio I. Si se corrige la autonomía en el catálogo
          de drones, los <b>vuelos ya registrados</b> que guardaron el valor viejo <b>no se actualizan solos</b> — es
          una dependencia transitiva igual que la del comercio remitente en PaqueRed, salvo que acá no hay ninguna
          frase del enunciado que justifique congelarlo a propósito (no es un snapshot declarado como el del
          importe). Corresponde sacarlo: <code>VUELO</code> no debería tener esas columnas, se consultan al Servicio I
          cuando hagan falta.</p>
          <p><b>b) NO.</b> Cada servicio tiene su propia base de datos; no existe integridad referencial entre bases
          distintas. Se guardan los IDs como referencias lógicas, sin FK.</p>
          <p><b>c) NO.</b> Esos tres campos sólo se conocen <b>cuando el vuelo termina</b>. Mientras el vuelo está
          <b>en curso</b> (estado <code>EnVuelo</code>), no hay aterrizaje, ni kilómetros finales, ni importe
          calculado todavía — forzarlos a NOT NULL impediría registrar un vuelo que recién despegó. Tienen que ser
          <b>nullable</b>, y completarse recién al registrar el aterrizaje.</p>
          <p class="mini"><b>Y de yapa, el de siempre:</b> los tres <code>cobro_intentoN</code> son un grupo
          repetitivo que viola 1FN — corresponde la entidad <code>INTENTO_COBRO</code>.</p>
        </details>

        <h2>3) Snapshot y desnormalización (20 puntos)</h2>
        <div class="card">
          <p><b>a)</b> El 10/12 un comercio envió un paquete y la app informó que el kilómetro costaba $500. El 20/12
          el área comercial corrigió esa tarifa a $650, manteniendo su identificación. Hoy, al consultar el
          comprobante del 10/12, el Servicio II muestra el importe recalculado a $650. ¿Qué problema explica esto?
          ¿Qué agregaría y en qué entidad? ¿Consistencia o performance? <i>(10 puntos)</i></p>
          <p><b>b)</b> El panel de operadores muestra, para cada base, la cantidad de drones disponibles. Hoy se
          obtiene contando el historial de estados (millones de registros) y, en temporada alta, la consulta demora
          más de 6 segundos. Proponga una desnormalización: qué dato almacenaría, en qué entidad, y cómo lo
          mantendría actualizado. ¿Qué tipo de desnormalización es y qué riesgo introduce? <i>(10 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — a) por consistencia</summary>
          <p><code>VUELO</code> guarda una <b>referencia</b> a la tarifa y el importe se recalcula leyéndola; al
          corregirse manteniendo la identificación, el comprobante viejo cambia solo. Se agregan en
          <code>VUELO</code> los valores <b>congelados al finalizar</b>: <code>precio_km_aplicado</code>,
          <code>cargo_fijo_aplicado</code>, <code>franja_aplicada</code>. Es desnormalización <b>por consistencia</b>:
          no se duplica para acelerar nada, se duplica para que el comprobante sea fiel a lo informado — el
          enunciado lo pide textual ("debe poder auditarse tal como se informó, incluso años después").</p>
        </details>
        <details class="qa">
          <summary>Solución — b) por performance</summary>
          <p>Se agrega una columna <code>cantidad_disponibles</code> en <code>BASE_OPERATIVA</code> (o una tabla
          resumen <code>BASE_DISPONIBILIDAD</code> si se quiere por tipo de dron), que se <b>incrementa o decrementa</b>
          cada vez que se cierra una fila en <code>ESTADO_DRON</code> hacia o desde "Disponible" — en la misma
          transacción, o mediante un evento que un consumidor aplica. Es desnormalización <b>por performance</b>: el
          objetivo es evitar contar millones de filas en cada consulta del panel, no preservar un valor histórico.
          <b>Riesgo:</b> el contador puede <b>desincronizarse</b> del historial real si algún cambio de estado no
          actualiza el contador (un bug, una transacción que falla a medias) — se mitiga con una <b>reconciliación
          periódica</b> que recalcula el contador desde el historial y corrige la deriva.</p>
        </details>

        <h1 class="sec">Sección 4 · Arquitectura Parte II (100 puntos)</h1>

        <h2>1) Tabla de métricas (16 puntos)</h2>
        <div class="card">
          <p>El Servicio de Envíos y Vuelos corre con tres instancias fijas detrás de un balanceador. El 23/12 a las
          19:30 los comercios reportan que la app "queda cargando". No hubo despliegues desde el 20/12.</p>
          <p><b>a)</b> Interprete la evolución de cada una de las cuatro señales <i>(8 puntos)</i>. <b>b)</b> El
          equipo propone agregar dos instancias. ¿Resolvería el problema? ¿Por qué? ¿Qué acción inmediata tomaría?
          <i>(4 puntos)</i>. <b>c)</b> ¿Qué alerta configuraría para detectarlo antes que los usuarios? Indique señal
          y criterio de disparo <i>(4 puntos)</i>.</p>
          <p class="mini"><b>Las tres tablas que te pueden dar, y cómo distinguirlas en 5 segundos.</b> Mirá siempre
          la columna de <b>tráfico</b> primero.</p>
        </div>
        <details class="qa">
          <summary>Solución — los tres casos posibles</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th></th><th>Caso A · tráfico <b>cae</b></th><th>Caso B · tráfico <b>plano</b></th><th>Caso C · tráfico <b>crece de verdad</b></th></tr></thead>
            <tbody>
              <tr><td>Latencia y errores</td><td><b>Mejoran</b> (mentira)</td><td><b>Empeoran</b></td><td><b>Empeoran</b>, más rápido que el tráfico</td></tr>
              <tr><td>¿Problema de demanda?</td><td>No: no llega demanda</td><td>No: la demanda es la misma</td><td><b>Sí, es demanda real</b> — no hubo despliegue, nada cambió salvo la carga</td></tr>
              <tr><td>Dónde está la falla</td><td>Aguas arriba: red, DNS, el borde</td><td>Adentro: el servicio o su base</td><td>Capacidad <b>insuficiente</b> para el pico, o un <b>cuello de botella que no escala linealmente</b></td></tr>
              <tr><td>Señal que anticipa</td><td>Tráfico</td><td>Saturación</td><td><b>Saturación</b>, igual que en B</td></tr>
              <tr><td>¿Agregar instancias resuelve?</td><td>No aplica</td><td><b>No</b>, si el cuello es la base compartida</td><td><b>Puede no alcanzar</b>: si la latencia crece <i>más rápido</i> que el tráfico (acá: tráfico x3,5, latencia x8), hay un recurso que no escala linealmente con más instancias — típicamente la base de datos. Agregar instancias de aplicación ayuda, pero no soluciona el cuello de fondo.</td></tr>
              <tr><td>Acción inmediata</td><td>Prueba sintética, revisar el borde</td><td>Rollback si hubo deploy</td><td><b>Autoescalar ya</b> como paliativo, y en paralelo medir con trazas <b>dónde</b> está el cuello (probablemente la base) antes de prometer que 2 instancias más alcanzan</td></tr>
            </tbody>
          </table></div>
          <p><b>b) Respuesta completa para el Caso C:</b> agregar dos instancias <b>alivia pero no garantiza
          resolver</b> el problema, porque si el 85-99% de saturación es de <b>CPU de la base</b> (no de las
          instancias de aplicación), sumar aplicación no le quita presión a la base — puede incluso empeorar, porque
          más instancias abren más conexiones contra el mismo recurso. <b>Acción inmediata:</b> activar autoescalado
          ahora mismo como paliativo de corto plazo, y en paralelo revisar <b>trazas distribuidas</b> y consultas
          lentas para confirmar si el cuello es la base, antes de invertir en más instancias de aplicación que no
          resuelvan nada.</p>
          <p><b>c) Alerta:</b> sobre la <b>saturación</b> (CPU o conexiones a la base), con un umbral del
          <b>70-80% sostenido durante varios minutos</b> — porque es la señal que <b>anticipa</b>: subió antes que la
          latencia y mucho antes que los errores.</p>
        </details>

        <h2>2) Integración con un externo intermitente (24 puntos)</h2>
        <div class="card">
          <p>Cada vuelo debe <b>reportarse a la Autoridad Aeronáutica</b> mediante su API REST, que no puede
          modificarse. El organismo es intermitente: responde con errores y a veces tarda más de 30 segundos; el
          servicio agotó sus hilos de atención y hubo <b>reportes duplicados</b>. El negocio aceptó que el reporte sea
          diferido. ¿Qué mecanismo propondría? Describa el flujo e indique cómo resuelve (i) la intermitencia, (ii) la
          falla de quien procesa en medio del procesamiento, (iii) los duplicados y (iv) los que nunca pueden
          procesarse.</p>
        </div>
        <details class="qa">
          <summary>Solución — cola + outbox + idempotencia + DLQ</summary>
          ${APP.uml(`flowchart LR
    CB["Controlador de Base<br/>cola local si no hay red"] -->|"HTTPS"| S["Servicio II<br/>Envios y Vuelos"]
    S -->|"1. guarda vuelo + outbox<br/>misma transaccion"| DB[("BD Servicio II")]
    S -->|"2. publica VueloFinalizado<br/>AMQP 5672"| B{{"«broker» RabbitMQ<br/>cola reportes"}}
    B -->|"3. consume"| W["Worker de reportes<br/>xN instancias"]
    W -->|"4. POST /vuelos  Idempotency-Key<br/>timeout 3s + backoff + circuit breaker"| AA["«externo»<br/>Autoridad Aeronautica"]
    W -->|"5. ACK recien tras exito"| B
    B -.->|"tras N fallos"| DLQ{{"DLQ reportes<br/>+ alerta"}}`, "Flujo del reporte diferido")}
          <ol>
            <li>Termina el vuelo. El servicio lo <b>guarda</b> y, en la <b>misma transacción</b>, escribe el reporte en una tabla <b>outbox</b>.</li>
            <li>Responde al instante. El dron queda libre.</li>
            <li>Un <b>job programado</b> lee el outbox y publica en la cola.</li>
            <li>El worker consume y llama a la API del organismo.</li>
            <li>Si sale bien, <b>da el ACK</b> y el broker borra el mensaje.</li>
          </ol>
          <p><b>(i) Intermitencia:</b> timeout corto (3-5 s, nunca 30), reintentos con backoff (1, 2, 4, 8 s),
          circuit breaker tras fallos seguidos. <b>(ii) Falla a mitad de camino:</b> ACK manual y posterior; si el
          worker muere antes, el broker reentrega a otro — mensajes persistentes, cola durable. <b>(iii)
          Duplicados:</b> clave de idempotencia por <code>id_vuelo</code> con UNIQUE, y se envía también al organismo
          como <code>Idempotency-Key</code>. <b>(iv) Los que nunca pueden procesarse:</b> tras N reintentos, a la
          <b>DLQ</b>, con alerta — acá son reportes obligatorios a un organismo estatal, así que una DLQ sin mirar es
          un problema regulatorio.</p>
          <p class="mini"><b>Lo propio de RenoRed:</b> el mismo patrón se aplica un escalón antes, entre el
          Controlador de Base y el central (Sección 2, punto 2).</p>
        </details>

        <h2>3) Auditar tres decisiones de caché (24 puntos)</h2>
        <div class="card">
          <p>La app y la web muestran un mapa con las bases y la disponibilidad de drones, consultadas decenas de
          miles de veces por minuto en los picos, 85% sobre las mismas 100 bases, con la base del Servicio I sobre el
          80% de CPU. La ficha cambia poco por temporada, las tarifas semanalmente (con correcciones posibles en
          cualquier momento) y la disponibilidad en segundos. La app también muestra "Mis envíos", con datos del
          comercio. Para reducir la carga, el equipo propone incorporar una caché distribuida con estas decisiones:</p>
          <p><b>C1.</b> Almacenar la ficha completa de cada base, <b>incluidas las tarifas</b>, con una expiración de
          24 horas.</p>
          <p><b>C2.</b> Almacenar la disponibilidad de drones de cada base con la <b>misma expiración que su
          ficha</b>.</p>
          <p><b>C3.</b> Almacenar la respuesta de "Mis envíos" usando como clave <b>la URL de la consulta, sin
          incluir al comercio</b>.</p>
          <p><b>a)</b> Indique si cada decisión es adecuada o no; para las que no lo sean, explique el problema y
          proponga una alternativa <i>(12 puntos)</i>. <b>b)</b> ¿Incorporaría algún otro nivel de caché (por ejemplo,
          en el cliente o una CDN)? ¿Para qué datos? <i>(6 puntos)</i>. <b>c)</b> ¿Qué métricas observaría para
          comprobar que la caché cumple su objetivo? <i>(6 puntos)</i></p>
        </div>
        <details class="qa">
          <summary>Solución — C1 y C2 no, C3 no (y por qué cada una)</summary>
          <p><b>C1. NO es adecuada.</b> Mezcla en <b>una sola entrada con un solo TTL</b> dos datos de volatilidad
          distinta: la ficha cambia poco (24h está bien para eso) pero las <b>tarifas pueden corregirse en cualquier
          momento</b> — con esta decisión, una corrección no se reflejaría hasta 24 horas después, y no hay ninguna
          invalidación mencionada. <b>Alternativa:</b> separar la ficha (TTL largo, 24h) de las tarifas (TTL corto,
          5-15 min, <b>más invalidación activa</b> al corregir: el Servicio I purga la clave de esa tarifa en la
          misma operación de la corrección).</p>
          <p><b>C2. NO es adecuada.</b> La disponibilidad cambia <b>en segundos</b>; una expiración de 24 horas
          mostraría drones <b>disponibles que ya están en vuelo</b>, o viceversa — es un dato operativo, no uno de
          referencia. <b>Alternativa:</b> no cachear la disponibilidad, o cachearla con un TTL de pocos segundos, y
          siempre <b>revalidar contra la fuente de verdad</b> antes de confirmar una reserva.</p>
          <p><b>C3. NO es adecuada, y es la más grave de las tres.</b> Si la clave de caché es <b>sólo la URL</b> y
          no incluye al comercio, dos comercios distintos consultando "Mis envíos" por la <b>misma ruta</b>
          recibirían <b>la misma respuesta cacheada</b> — es decir, el comercio B vería los envíos del comercio A.
          Es una <b>fuga de datos personales</b>, no sólo un dato viejo. <b>Alternativa:</b> no cachear "Mis envíos"
          en una caché compartida; si hiciera falta, la clave tiene que incluir el <b>identificador del comercio</b>
          (o usar caché privada del lado del cliente, nunca compartida entre usuarios).</p>
          <p><b>b)</b> Sí: una <b>CDN</b> para la lista de bases del mapa (estática, pública) y para los recursos
          estáticos de la app. Caché del navegador para assets versionados. Nada personalizado va en ninguna de las
          dos.</p>
          <p><b>c)</b> <b>Tasa de aciertos</b> (hit ratio) por tipo de dato · <b>CPU de la base</b> del Servicio I
          bajando del 80% · <b>consultas por minuto</b> contra la base, antes y después · <b>latencia p95</b> de la
          ficha.</p>
        </details>

        <h2>4) Arquitectura del lanzamiento (36 puntos)</h2>
        <div class="card">
          <p>Primer lanzamiento con un equipo chico y pocos meses. En temporada el Servicio II recibe <b>hasta 15
          veces</b> su carga habitual; <b>fuera de temporada la demanda es mínima</b>. El Servicio I cambia poco y el
          Servicio III (datos personales y medios de pago) podría reutilizarse en otros productos. Clientes: web y
          app (comercios), app de seguimiento (destinatarios), panel web (operadores y auditores externos — estos
          últimos sólo deben ver datos agregados, nunca envíos individuales) y el Controlador de Base en campo.</p>
          <p><b>a)</b> ¿Monolito (modular) o arquitectura de servicios? ¿Lo desplegaría en la nube o on-premise?
          Justifique con al menos tres atributos de calidad (defínalos) <i>(10 puntos)</i>. <b>b)</b> Genere el
          Diagrama de Componentes y Despliegue <i>(12 puntos)</i>. <b>c)</b> ¿Cómo manejaría las sesiones con
          servidores stateless? ¿Qué incluiría el token y cómo lo validarían los servicios sin consultar al que
          administra usuarios en cada solicitud? <i>(7 puntos)</i>. <b>d)</b> ¿Qué tipo de cliente para el panel
          (liviano, liviano desacoplado o pesado) y qué tipo de app (nativa o híbrida) para el Controlador de Base?
          Justifique con atributos de calidad <i>(7 puntos)</i>.</p>
        </div>
        <details class="qa">
          <summary>Solución — a) Monolito modular, en la nube</summary>
          <p><b>Monolito modular</b>, con tres módulos que respetan los límites ya definidos, <b>desplegado en la
          nube</b> (no on-premise).</p>
          <ul>
            <li><b>Mantenibilidad</b> — <i>facilidad para modificar el sistema con el equipo disponible</i>. Con un equipo chico, microservicios imponen despliegues independientes y consistencia eventual: infraestructura que se come el plazo.</li>
            <li><b>Elasticidad</b> — <i>capacidad de ajustar recursos a la demanda, pagando sólo lo que se usa</i>. "Fuera de temporada la demanda es mínima": comprar y mantener hardware propio para atender un pico de 3 semanas al año, y que el resto del tiempo esté ocioso, es exactamente lo que la nube evita — se escala hacia arriba en diciembre y hacia abajo el resto del año, pagando por uso. <b>Esto decide nube sobre on-premise</b>: on-premise obliga a comprar para el pico y sostener ese costo los 11 meses restantes.</li>
            <li><b>Escalabilidad</b> — <i>capacidad de sostener más carga agregando recursos</i>. El x15 se cubre escalando el monolito horizontalmente con autoescalado, más caché y cola para la telemetría.</li>
          </ul>
          <p class="mini"><b>El matiz propio de RenoRed:</b> la <b>ingesta de telemetría</b> conviene separarla desde
          el día uno — perfil de carga incompatible con el resto — sin que eso signifique microservicios.</p>
        </details>
        <details class="qa">
          <summary>Solución — b) Diagrama de componentes y despliegue</summary>
          ${APP.uml(`flowchart TB
    subgraph CAMPO["Bases operativas — conectividad intermitente"]
      CB["«nodo» Controlador de Base<br/>«cliente pesado» autonomo<br/>BD local + cola de sincronizacion"]
      DR["«dispositivo» Dron<br/>telemetria cada 5s por radio"]
    end
    subgraph CLI["Clientes"]
      WC["Sitio web comercios<br/>«liviano desacoplado»"]
      AC["App movil comercios<br/>«hibrida»"]
      AD["App seguimiento<br/>destinatarios"]
      PO["Panel operadores y auditores<br/>«pesado / SPA»"]
    end
    CDN["«CDN»<br/>mapa, estaticos"]
    LB["«balanceador»<br/>HTTPS 443, health checks"]
    GW["«API Gateway»<br/>valida JWT, rate limit"]
    subgraph NUBE["Nube — N instancias, autoescalado x15"]
      M1["Modulo I<br/>Bases y Flota"]
      M2["Modulo II<br/>Envios y Vuelos"]
      M3["Modulo III<br/>Comercios y Destinatarios"]
    end
    ING["Ingesta de telemetria<br/>componente separado xN"]
    WK["Worker de reportes<br/>y cobros xN"]
    RD[("«cache» Redis")]
    BR{{"«broker» RabbitMQ<br/>AMQP 5672"}}
    DB1[("BD Servicio I")]
    DB2[("BD Servicio II<br/>+ replica de lectura")]
    DB3[("BD Servicio III<br/>cifrada en reposo")]
    TS[("«serie de tiempo»<br/>telemetria")]
    AA["«externo»<br/>Autoridad Aeronautica"]
    PG["«externo»<br/>Pasarela de pagos"]
    DR -->|"radio"| CB
    CB -->|"HTTPS + reenvio diferido"| LB
    WC --> CDN
    AC --> CDN
    AD --> CDN
    PO --> CDN
    CDN --> LB
    LB --> GW
    GW --> M1
    GW --> M2
    GW --> M3
    GW --> ING
    M1 --> RD
    M1 --> DB1
    M2 --> DB2
    M2 --> BR
    M3 --> DB3
    ING --> BR
    BR --> TS
    BR --> WK
    WK -->|"timeout, reintentos, circuit breaker"| AA
    WK --> PG
    BR -.->|"tras N fallos"| DLQ{{"DLQ + alerta"}}`, "Componentes y despliegue — RenoRed")}
          <p class="mini">Lo que no puede faltar: el Controlador de Base como nodo propio en campo con BD local y
          cola · dron conectado por radio al controlador, no al central · ingesta de telemetría separada con base de
          series de tiempo · broker + worker + DLQ · autoescalado x15 escrito explícito · tres bases sin FK entre
          ellas · todos los conectores rotulados con protocolo y puerto.</p>
        </details>
        <details class="qa">
          <summary>Solución — c) Sesiones y token</summary>
          <p><b>JWT firmado</b>: con varias instancias detrás de un balanceador, la sesión en memoria obliga a
          sticky sessions, que no sobreviven la caída de una instancia — justo lo que no querés con el x15.</p>
          <p><b>Qué lleva el token:</b> <code>sub</code> (id de usuario) · <code>rol</code> (COMERCIO, OPERADOR,
          <b>AUDITOR</b>, CONTROLADOR) · <code>alcance</code> (<code>id_base</code> o <code>id_comercio</code>, para
          filtrar lo que ve cada uno — el rol <b>AUDITOR</b> lleva un alcance que lo limita a <b>vistas agregadas</b>,
          nunca a envíos individuales ni datos personales) · <code>exp</code> corto (5-15 min) ·
          <code>iss</code>, <code>aud</code>, <code>jti</code>. Nunca datos sensibles: el payload va codificado en
          Base64, no cifrado.</p>
          <p><b>Validación sin consultar al servicio de usuarios:</b> <b>firma asimétrica</b>. El Servicio III firma
          con su clave privada y publica la pública; cada servicio la descarga al arrancar y verifica la firma
          localmente, más <code>exp</code>, <code>iss</code> y <code>aud</code>. Cero llamadas de red.</p>
          <p class="mini"><b>El costo:</b> un JWT no se puede revocar — se mitiga con vencimiento corto más refresh
          token revocable del lado del servidor.</p>
        </details>
        <details class="qa">
          <summary>Solución — d) Tipo de cliente del panel y app del Controlador</summary>
          <p><b>Panel de operadores y auditores: cliente pesado (SPA).</b> <b>Usabilidad</b> — tablero interactivo con
          indicadores que se actualizan sin recargar la página completa. <b>Escalabilidad</b> — el armado de la vista
          lo paga el navegador, no el servidor. <b>Mantenibilidad</b> — consume la misma API que el resto de los
          clientes, sin duplicar lógica de negocio.</p>
          <p><b>Controlador de Base: cliente pesado, autónomo — no es una elección entre nativa o híbrida, es la
          única opción posible.</b> El enunciado lo decide solo: "deben poder aterrizar aun sin conexión". Un cliente
          liviano no puede cumplir eso, porque sin red no tiene a quién preguntarle.</p>
          <ul>
            <li><b>Disponibilidad</b> — con base de datos local y lógica de autorización en el propio controlador, sigue operando durante cortes de horas.</li>
            <li><b>Tolerancia a fallos</b> — degrada: sin central, autoriza con lo que tiene cacheado y encola lo que hay que informar.</li>
            <li><b>Performance</b> — una autorización de aterrizaje se resuelve en milisegundos, local, sin esperar un viaje de ida y vuelta por una red intermitente.</li>
          </ul>
        </details>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Antes de entrar</div>
          <p>Si algo de acá no te cerró, está explicado desde cero en el apunte.</p>
          <button class="btn" data-go="p2-fundamentos" type="button">Ir al apunte completo</button>
          <button class="btn" data-go="p2-parcial-2026" type="button">Parcial miércoles</button>
          <button class="btn" data-go="p2-parcial-2026-martes" type="button">Parcial martes</button>
        </div>
      `;
    },
  });
})();
