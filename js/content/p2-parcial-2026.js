/* ============================================================
   P2 · PARCIAL REAL 2026 (Miércoles) — PaqueRed, resuelto completo
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-parcial-2026",
    title: "⭐ Parcial 2026 · Miércoles (PaqueRed)",
    tag: "⭐",
    group: "Exámenes reales resueltos (P2)",
    resumen: "El segundo parcial 2026 (PaqueRed) resuelto punto por punto, con DER y diagramas",
    keywords: ["parcial 2026", "paquered", "locker", "casillero", "der", "tercera forma normal", "3fn", "desnormalizacion", "snapshot", "tarifa", "metricas", "caida de trafico", "cola", "idempotencia", "dlq", "cache", "ttl", "monolito modular", "despliegue", "offline"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">El parcial de verdad</div>
          <h1>Segundo parcial 2026 · Miércoles — PaqueRed, resuelto</h1>
          <p class="lead">Este es el <b>parcial real</b> del turno miércoles, completo y resuelto punto por punto.
          Es el material más valioso del sitio: no es una simulación, es <b>exactamente</b> lo que la cátedra toma y
          cómo lo redacta. Si resolvés este bien, sabés responder el próximo.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Para imprimir</div>
          <p>Se imprime con las soluciones abiertas y los diagramas grandes, uno por hoja.</p>
          <button class="btn js-print" type="button">Imprimir el parcial resuelto (A4)</button>
        </div>

        <div class="callout warn no-print-modelo">
          <div class="callout-title">Cómo usar esta página</div>
          <p><b>Resolvé cada punto en papel antes de abrir la solución.</b> Leer la respuesta sin haberla intentado no
          entrena nada. Tiempos reales: <b>50 minutos</b> el Punto 1 (modelado) y <b>50 minutos</b> el Punto 2
          (arquitectura).</p>
          <p class="mini"><b>Condición de aprobación:</b> 60% en <b>cada</b> tema por separado (Modelado y
          Arquitectura), 80% en cada uno para promocionar. Cada tema se aprueba y se recupera por separado, así que
          <b>no se compensan</b>: no sirve hacer 100% en uno y 40% en el otro.</p>
        </div>

        <h2>Contexto</h2>
        <div class="enunciado">
          <p><b>PaqueRed</b> opera una red de <b>lockers inteligentes</b> para entrega y retiro de paquetes de comercios
          electrónicos. Los transportistas depositan paquetes en un casillero, los destinatarios los retiran y la
          empresa opera y audita la red. <b>El sistema se compone de tres servicios, cada uno con su propia base de
          datos.</b></p>
          <p><b>Servicio I — Puntos de Retiro y Lockers.</b> Cada <b>punto de retiro</b> (nombre, dirección,
          coordenadas, zona horaria, tipo de ubicación: comercio, estación de transporte u oficinas) tiene
          <b>horarios de acceso por día de la semana, con una o más franjas por día</b>, y <b>servicios
          complementarios tomados de un catálogo</b> (24 h, vigilancia, techado). Posee <b>módulos</b> (N° de serie
          único, estado operativo e <b>historial de mantenimientos</b> con fecha, tipo, técnico y descripción). Cada
          módulo tiene uno o más <b>casilleros</b>, de un <b>tipo definido en un catálogo</b> (S, M, L, M refrigerado,
          con dimensiones y peso máximo). La disponibilidad se gestiona por casillero (libre, ocupado, reservado,
          fuera de servicio) y <b>debe conocerse el estado que tuvo a lo largo del tiempo</b>.</p>
          <p>Las <b>tarifas</b> definen el precio por hora de guarda y un cargo fijo según el <b>tipo de casillero</b>
          y la <b>franja horaria</b> (diurna, nocturna, fin de semana), con <b>vigencia desde-hasta</b> (el hasta es
          opcional). Hay una <b>tarifa general de la red</b> y cada punto puede tener <b>tarifas propias, que
          prevalecen</b>. El área comercial <b>puede corregir una tarifa ya cargada manteniendo su
          identificación</b>.</p>
          <p><b>Servicio II — Depósitos y Retiros.</b> Reservas de un casillero para una ventana horaria (pueden
          vencer sin concretarse) y depósitos de paquetes, con o sin reserva previa: transportista, destinatario,
          casillero, código de seguimiento, comercio remitente (CUIT, razón social, rubro), fechas de depósito y
          retiro, horas de guarda, tarifa aplicada e importe, más eventos del casillero. Las primeras 48 h no se
          cobran; el excedente se cobra al retirar con una pasarela externa y, si falla, <b>se reintenta hasta tres
          veces conservando el resultado de cada intento</b>. <b>El importe cobrado debe poder auditarse tal como se
          le informó al destinatario, incluso años después.</b></p>
          <p><b>Servicio III — Personas y Transportistas.</b> Destinatarios (contacto, plan de suscripción, medios de
          pago tokenizados) y transportistas (legajo, empresa, estado). <b>No se modela.</b></p>
        </div>

        <h1 class="sec">Punto 1 · Modelado de datos (50 puntos)</h1>

        <h2>1) Modelo de datos del Servicio I (30 puntos)</h2>
        <div class="card">
          <p>Diseñe el modelo de datos del Servicio I. Indique los <b>supuestos</b> que considere necesarios y
          <b>justifique las decisiones más importantes en formato de viñetas, con un renglón como máximo</b> por
          justificación.</p>
          <p class="mini"><b>Ojo al formato:</b> pide viñetas de <b>un renglón</b>. No escribas párrafos: se corrige
          que la justificación sea puntual y que esté <b>atada a una frase del enunciado</b>.</p>
        </div>
        <details class="qa">
          <summary>Solución — DER del Servicio I</summary>
          ${APP.uml(`erDiagram
    TIPO_UBICACION ||--o{ PUNTO_RETIRO : clasifica
    PUNTO_RETIRO ||--|{ HORARIO_ACCESO : "tiene (1,N)"
    PUNTO_RETIRO ||--o{ PUNTO_SERVICIO : ofrece
    SERVICIO_COMPLEMENTARIO ||--o{ PUNTO_SERVICIO : "se ofrece en"
    PUNTO_RETIRO ||--|{ MODULO : "aloja (1,N)"
    MODULO ||--o{ MANTENIMIENTO : recibe
    MODULO ||--|{ CASILLERO : "se compone de (1,N)"
    TIPO_CASILLERO ||--o{ CASILLERO : clasifica
    CASILLERO ||--|{ ESTADO_CASILLERO : "historiza (1,N)"
    PUNTO_RETIRO ||--o{ TARIFA : "define propia (0,N)"
    TIPO_CASILLERO ||--o{ TARIFA : "se tarifa por"
    FRANJA_HORARIA ||--o{ TARIFA : aplica
    TIPO_UBICACION {
      int id_tipo_ubicacion PK
      string nombre "UNIQUE NOT NULL - COMERCIO, ESTACION, OFICINAS"
    }
    PUNTO_RETIRO {
      int id_punto PK
      int id_tipo_ubicacion FK "NOT NULL"
      string nombre "NOT NULL"
      string calle "NOT NULL - direccion EMBEBIDA"
      string altura
      string localidad "NOT NULL"
      string provincia
      string codigo_postal
      decimal latitud "DECIMAL(9,6) NOT NULL"
      decimal longitud "DECIMAL(9,6) NOT NULL"
      string zona_horaria "NOT NULL - IANA, America/Argentina/Buenos_Aires"
      string estado "CHECK (ACTIVO, INACTIVO, EN_INSTALACION)"
    }
    HORARIO_ACCESO {
      int id_horario PK
      int id_punto FK "NOT NULL"
      int dia_semana "CHECK (1..7) NOT NULL"
      time hora_desde "NOT NULL"
      time hora_hasta "NOT NULL"
    }
    SERVICIO_COMPLEMENTARIO {
      int id_servicio PK
      string nombre "UNIQUE NOT NULL - 24HS, VIGILANCIA, TECHADO"
      string descripcion
    }
    PUNTO_SERVICIO {
      int id_punto PK "y FK"
      int id_servicio PK "y FK"
    }
    MODULO {
      int id_modulo PK
      string nro_serie "UNIQUE NOT NULL - clave natural"
      int id_punto FK "NOT NULL"
      string estado_operativo "CHECK (OPERATIVO, EN_REPARACION, BAJA)"
      date fecha_instalacion
    }
    MANTENIMIENTO {
      int id_mantenimiento PK
      int id_modulo FK "NOT NULL"
      datetime fecha "NOT NULL"
      string tipo "CHECK (PREVENTIVO, CORRECTIVO) NOT NULL"
      string tecnico "NOT NULL - ver supuesto 3"
      string descripcion
    }
    TIPO_CASILLERO {
      int id_tipo_casillero PK
      string codigo "UNIQUE NOT NULL - S, M, L, M_REFRIGERADO"
      string descripcion
      int alto_cm "NOT NULL"
      int ancho_cm "NOT NULL"
      int profundidad_cm "NOT NULL"
      decimal peso_maximo_kg "NOT NULL"
      boolean refrigerado "NOT NULL DEFAULT false"
    }
    CASILLERO {
      int id_casillero PK
      int id_modulo FK "NOT NULL"
      int nro_casillero "NOT NULL - UNIQUE con id_modulo"
      int id_tipo_casillero FK "NOT NULL"
      string disponibilidad_actual "CHECK (LIBRE, OCUPADO, RESERVADO, FUERA_SERVICIO)"
    }
    ESTADO_CASILLERO {
      int id_estado PK
      int id_casillero FK "NOT NULL"
      string disponibilidad "CHECK (LIBRE, OCUPADO, RESERVADO, FUERA_SERVICIO) NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es el estado vigente"
      string motivo
    }
    FRANJA_HORARIA {
      int id_franja PK
      string nombre "UNIQUE NOT NULL - DIURNA, NOCTURNA, FIN_DE_SEMANA"
      time hora_desde
      time hora_hasta
    }
    TARIFA {
      int id_tarifa PK
      int id_punto FK "NULL - si es NULL es la tarifa GENERAL de la red"
      int id_tipo_casillero FK "NOT NULL"
      int id_franja FK "NOT NULL"
      decimal precio_hora_guarda "NOT NULL"
      decimal cargo_fijo "NOT NULL"
      date vigente_desde "NOT NULL"
      date vigente_hasta "NULL - vigencia abierta"
    }`, "Servicio I — Puntos de Retiro y Lockers")}

          <h3>Supuestos</h3>
          <ul>
            <li>El <b>técnico</b> que hace el mantenimiento se guarda como dato del Servicio I; si fuera personal de la empresa pertenecería al Servicio III y no se referencia con FK entre bases.</li>
            <li>Las <b>franjas horarias</b> (diurna, nocturna, fin de semana) son un catálogo fijo y no se superponen.</li>
            <li>Un punto de retiro no puede tener <b>dos tarifas vigentes a la vez</b> para el mismo tipo de casillero y franja.</li>
            <li>Los <b>horarios de acceso</b> se repiten todas las semanas; los feriados no se modelan.</li>
          </ul>

          <h3>Justificaciones (una línea cada una, como lo pide el enunciado)</h3>
          <ul>
            <li><b>HORARIO_ACCESO es una entidad propia</b> porque el enunciado dice "una o más franjas por día": varias filas por punto y día.</li>
            <li><b>Servicios complementarios en catálogo + tabla intermedia</b> porque son "tomados de un catálogo" y un punto ofrece varios (N:M).</li>
            <li><b>TIPO_CASILLERO es catálogo</b> porque el enunciado lo dice explícitamente, y así dimensiones y peso máximo no se repiten en cada casillero (evita redundancia y 3FN).</li>
            <li><b>TIPO_UBICACION como catálogo</b> en vez de texto libre, para que los valores sean controlados y se puedan agregar sin tocar el esquema.</li>
            <li><b>ESTADO_CASILLERO con desde/hasta</b> porque pide "conocer el estado que tuvo a lo largo del tiempo": el estado actual solo no alcanza.</li>
            <li><b>disponibilidad_actual duplicada en CASILLERO</b> es una desnormalización por <b>performance</b>, para no buscar el estado vigente en el historial en cada consulta del mapa.</li>
            <li><b>MANTENIMIENTO es entidad separada</b> porque es un "historial": varios por módulo, con fecha, tipo, técnico y descripción.</li>
            <li><b>nro_serie es UNIQUE pero la PK es subrogada</b>, para que un cambio de serie no se propague a todas las FK.</li>
            <li><b>TARIFA con id_punto NULL = tarifa general de la red</b>: resuelve "tarifa general y tarifas propias" con una sola entidad, sin duplicar estructura.</li>
            <li><b>La precedencia (la tarifa del punto prevalece) es lógica de negocio</b>, no del modelo: se resuelve buscando primero la del punto y, si no hay, la general.</li>
            <li><b>vigente_desde/vigente_hasta con hasta NULL</b> para representar la vigencia abierta sin una fila extra.</li>
            <li><b>Dirección embebida en PUNTO_RETIRO</b> (calle, altura, localidad…) y no como entidad, porque no se comparte ni se consulta por sí sola.</li>
            <li><b>Sin FK a otros servicios</b>: cada servicio tiene su propia base, así que no hay integridad referencial entre bases.</li>
          </ul>

          <div class="callout warn">
            <div class="callout-title">Los cuatro errores que más se descuentan acá</div>
            <ul>
              <li>Poner <b>dimensiones y peso máximo en CASILLERO</b> en vez del tipo: es redundancia y rompe 3FN.</li>
              <li>Guardar <b>un solo horario por punto y día</b>: el enunciado dice "una o más franjas por día".</li>
              <li>Guardar <b>solo el estado actual</b> del casillero: pide el histórico, es un punto entero.</li>
              <li>Hacer <b>dos entidades de tarifa</b> (general y por punto): con id_punto nullable alcanza.</li>
            </ul>
          </div>
        </details>

        <h2>2a) ¿DEPOSITO está en tercera forma normal? (5 puntos)</h2>
        <div class="card">
          <p>Dado el DER del Servicio II, responda <b>Sí o No y justifique brevemente</b> (1 o 2 renglones).</p>
        </div>
        <details class="qa">
          <summary>Solución — 2a</summary>
          <p><b>NO.</b> Y conviene dar <b>los dos</b> motivos, porque son dos violaciones distintas:</p>
          <ol>
            <li><b>Dependencia transitiva (viola 3FN).</b> <code>razon_social_remitente</code> y
            <code>rubro_remitente</code> no dependen de <code>id_deposito</code>: dependen de
            <code>cuit_remitente</code>, que es un atributo no clave. Un atributo que depende de otro atributo no clave
            es exactamente lo que 3FN prohíbe. <b>Solución:</b> entidad <code>COMERCIO_REMITENTE</code> (PK cuit o id
            subrogado, razón social, rubro) y en DEPOSITO queda solo la FK.</li>
            <li><b>Grupo repetitivo (ni siquiera llega a 1FN).</b> <code>cobro_intento1_fecha</code>,
            <code>cobro_intento2_fecha</code>, <code>cobro_intento3_fecha</code> y sus resultados son <b>el mismo
            atributo repetido tres veces</b> con un número pegado al nombre. Eso viola 1FN, y si no cumple 1FN no
            puede cumplir 3FN. <b>Solución:</b> entidad <code>INTENTO_COBRO</code> (id, id_deposito FK, nro_intento,
            fecha, resultado), que además saca el límite de tres del esquema.</li>
          </ol>
          <div class="callout key">
            <div class="callout-title">Las otras observaciones que suman (la cátedra las lista)</div>
            <ul>
              <li><b><code>horas_guarda</code> es un dato derivado:</b> se calcula de <code>fecha_deposito</code> y <code>fecha_retiro</code>. Guardarlo es redundancia — salvo que se declare como desnormalización, o como parte del snapshot del punto 3.</li>
              <li><b><code>EVENTO_CASILLERO</code> repite <code>id_casillero</code> e <code>id_punto</code>:</b> los dos son derivables desde <code>id_deposito</code>. Redundancia.</li>
              <li><b><code>RESERVA</code> y <code>DEPOSITO</code> se referencian en los dos sentidos:</b> referencia circular, una de las dos sobra.</li>
              <li><b>Tipos de dato mal elegidos:</b> fechas en <code>VARCHAR(30)</code> (impide comparar y ordenar) e importes en <code>FLOAT</code> (el redondeo binario genera diferencias en dinero: van en <code>DECIMAL(p,s)</code>).</li>
            </ul>
            <p class="mini">Las dos principales valen el punto; estas cuatro muestran que leíste el DER entero. Si te
            alcanza el renglón, meté al menos la de los tipos de dato.</p>
          </div>
          <p class="mini"><b>Cómo redactarlo en dos renglones, que es lo que piden:</b> "No. Razón social y rubro
          dependen de cuit_remitente, que no es clave — dependencia transitiva, va a una entidad COMERCIO. Además los
          tres cobro_intentoN son un grupo repetitivo que viola 1FN y deben ser la entidad INTENTO_COBRO."</p>
          <div class="callout key">
            <div class="callout-title">La trampa</div>
            <p>El que solo mira la dependencia transitiva se lleva la mitad del punto. El grupo repetitivo está
            <b>puesto a propósito</b>: el enunciado del Servicio II dice "se reintenta <b>hasta tres veces</b>
            conservando el resultado de cada intento", y el DER lo resolvió con tres pares de columnas. Ese es el
            anzuelo.</p>
          </div>
        </details>

        <h2>2b) ¿Es correcto que haya FK hacia CASILLERO, TARIFA y DESTINATARIO? (5 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2b</summary>
          <p><b>NO.</b> El enunciado dice que <b>cada servicio tiene su propia base de datos</b>. Una clave foránea es
          una restricción de integridad referencial que el motor <b>solo puede verificar dentro de una misma base</b>:
          entre bases distintas no existe y no se puede garantizar. CASILLERO y TARIFA son del Servicio I y
          DESTINATARIO del Servicio III.</p>
          <p><b>Qué se hace en su lugar:</b></p>
          <ul>
            <li>Guardar el identificador como <b>un dato más</b> (<code>id_casillero</code>, <code>id_tarifa</code>,
            <code>id_destinatario</code>), <b>sin FK</b> y sin integridad declarada.</li>
            <li><b>Copiar los datos que se necesitan</b> al momento de la operación (los del casillero y los de la
            tarifa aplicada), que es justo lo que pide el punto 3.</li>
            <li>Resolver la consulta por <b>API</b> cuando hace falta el dato actual, o mantener una copia local
            actualizada por <b>eventos</b>, aceptando consistencia eventual.</li>
            <li>La integridad pasa a ser <b>responsabilidad de la aplicación</b>, no del motor.</li>
          </ul>
          <p class="mini"><b>Y ojo:</b> lo mismo vale para las FK hacia <code>TRANSPORTISTA</code> (Servicio III) y hacia
          <code>PUNTO_RETIRO</code> (Servicio I), que el enunciado no nombra pero están en el DER. Son <b>cinco</b>
          referencias cruzadas, no tres.</p>
          <p class="mini"><b>Importante:</b> la FK de <code>EVENTO_CASILLERO</code> hacia <code>DEPOSITO</code>, y la
          de DEPOSITO hacia <code>RESERVA_CASILLERO</code>, <b>sí son correctas</b>: están dentro del Servicio II. No
          digas "ninguna FK es válida", porque es falso y se nota.</p>
          <p class="mini"><b>El concepto para nombrar:</b> si dos servicios comparten tablas o se referencian con FK,
          dejan de ser servicios independientes y se convierte en un <b>monolito distribuido</b>: tenés el acople del
          monolito más la complejidad de la red.</p>
        </details>

        <h2>3) Tarifa corregida y comprobante que cambia (10 puntos)</h2>
        <div class="card">
          <p>El 10/10 se depositó un paquete en un casillero M. Al retirarlo el 14/10, la destinataria vio que la hora
          de guarda excedente costaba <b>$400</b> y pagó ese valor. El 20/10 el área comercial corrigió esa tarifa a
          <b>$480</b>, <b>manteniendo su identificación</b>. El 21/10 el comprobante del retiro del 14/10 muestra el
          importe calculado a <b>$480</b> por hora. ¿Qué problema de modelado lo explica? ¿Qué datos agregaría y en qué
          entidad? ¿Desnormalización por consistencia o por performance? Justifique.</p>
        </div>
        <details class="qa">
          <summary>Solución — 3</summary>
          <h3>Qué problema de modelado lo explica</h3>
          <p>DEPOSITO guarda <b>una referencia a la tarifa</b> (<code>id_tarifa</code>) y no <b>el valor que se le
          aplicó al cliente</b>. El comprobante <b>recalcula</b> leyendo la tarifa por su id, y como la corrección
          mantuvo la misma identificación, la fila que lee hoy ya no contiene lo que contenía el 14/10. El dato
          histórico quedó <b>atado a un dato mutable</b>.</p>
          <p>Dicho con el vocabulario de la materia: falta <b>preservar el valor histórico</b>. Es el mismo problema
          clásico del precio del producto en una factura: la factura no puede recalcularse con el precio de hoy.</p>
          <p class="mini">Y no alcanza con versionar la tarifa (una fila nueva con otra vigencia), porque el enunciado
          dice explícitamente que el área comercial <b>corrige manteniendo la identificación</b>: ese camino está
          cerrado por diseño. La única salida es guardar el valor del lado del depósito.</p>

          <h3>Qué datos agregaría y en qué entidad</h3>
          <p>En <b>DEPOSITO</b>, los valores <b>congelados al momento del retiro</b>:</p>
          ${APP.code(`ALTER TABLE deposito ADD COLUMN precio_hora_aplicado  DECIMAL(10,2) NOT NULL;
ALTER TABLE deposito ADD COLUMN cargo_fijo_aplicado   DECIMAL(10,2) NOT NULL;
ALTER TABLE deposito ADD COLUMN franja_aplicada       VARCHAR(20)   NOT NULL;
ALTER TABLE deposito ADD COLUMN horas_cobradas        DECIMAL(6,2)  NOT NULL;
ALTER TABLE deposito ADD COLUMN horas_libres_aplicadas DECIMAL(6,2) NOT NULL;  -- las 48 h
-- importe_total ya existe y pasa a ser verificable: se puede recalcular
-- a partir de estas columnas sin leer TARIFA nunca mas.`, { lang: "sql", label: "Columnas a agregar en DEPOSITO" })}
          <p>Con esas columnas el comprobante se arma <b>sin tocar la tabla TARIFA</b>, y por eso deja de importar que
          la tarifa cambie después. Se conserva <code>id_tarifa</code> como referencia de trazabilidad (para saber
          <i>cuál</i> se usó), pero ya no se lee para calcular.</p>
          <p class="mini">Variante igual de válida: una entidad <code>COMPROBANTE</code> con el detalle congelado. En
          un parcial, agregar las columnas a DEPOSITO es más rápido de justificar.</p>

          <h3>¿Consistencia o performance?</h3>
          <p><b>Por consistencia.</b> La justificación, que es lo que se corrige:</p>
          <ul>
            <li>No se duplica el dato para <b>evitar un join ni para acelerar</b> una consulta: se duplica para que el
            valor histórico <b>no cambie</b> cuando cambia la fuente.</li>
            <li>El enunciado del Servicio II lo pide textual: <b>"el importe cobrado debe poder auditarse tal como se
            le informó al destinatario, incluso años después"</b>. Eso es un requisito de integridad histórica.</li>
            <li>La diferencia operativa con la otra: una desnormalización por <b>performance</b> exige mantener la
            copia <b>sincronizada</b> con la fuente (trigger, recálculo, evento). Esta es al revés: la copia es un
            <b>snapshot inmutable</b> y <b>jamás</b> debe actualizarse. Si alguien la "sincroniza", rompe exactamente
            lo que vino a resolver.</li>
          </ul>
          <div class="callout key">
            <div class="callout-title">La frase para la hoja</div>
            <p>"Es una desnormalización <b>por consistencia</b>: duplico el precio aplicado en DEPOSITO no para ganar
            performance sino para que el comprobante sea fiel a lo informado; a diferencia de una desnormalización por
            performance, este valor es un snapshot inmutable y nunca se sincroniza con TARIFA."</p>
          </div>
        </details>

        <h1 class="sec">Punto 2 · Arquitectura Parte II (50 puntos)</h1>

        <h2>1) La tabla de métricas (8 puntos)</h2>
        <div class="card">
          <p>El Servicio II corre con varias instancias detrás de un balanceador. Desde las 19:00 los transportistas
          reclaman que los lockers "no responden" al registrar un depósito, pero <b>el monitoreo no disparó ninguna
          alarma</b>. ¿Qué indica que la latencia y los errores hayan <b>mejorado</b>? ¿Qué señal evidencia el problema
          y por qué no dispara una alarma tradicional?</p>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Hora</th><th>Latencia p95</th><th>Tráfico (sol/min)</th><th>Errores (% 5xx)</th><th>Saturación (% hilos)</th></tr></thead>
            <tbody>
              <tr><td>17:30</td><td>0,6 s</td><td>380</td><td>0,2 %</td><td>34 %</td></tr>
              <tr><td>18:00</td><td>0,6 s</td><td>395</td><td>0,2 %</td><td>35 %</td></tr>
              <tr><td>18:30</td><td>0,5 s</td><td>370</td><td>0,1 %</td><td>31 %</td></tr>
              <tr><td>19:00</td><td>0,3 s</td><td><b>90</b></td><td>0,0 %</td><td>8 %</td></tr>
              <tr><td>19:30</td><td>0,2 s</td><td><b>8</b></td><td>0,0 %</td><td>2 %</td></tr>
            </tbody>
          </table></div>
        </div>
        <details class="qa">
          <summary>Solución — 2.1</summary>
          <h3>Qué indica que la latencia y los errores hayan mejorado</h3>
          <p>Que <b>dejaron de llegar solicitudes</b>. La mejora es <b>aparente</b>: no mejoró el sistema, se
          derrumbó la demanda. El tráfico cayó de <b>380 a 8 solicitudes por minuto, un 98%</b>, y la saturación del
          34% al 2%. Con el servicio prácticamente vacío, lo poco que entra se atiende sin esperar, y por eso baja el
          p95; y como casi no hay operaciones, tampoco hay 5xx.</p>
          <p>Las tres métricas se movieron <b>todas en el mismo sentido y en el mismo momento</b>, y eso es la pista:
          un sistema que mejora de verdad no deja de recibir trabajo al mismo tiempo. Lo que están midiendo son
          <b>los pocos pedidos que sí llegan</b>; los transportistas que no pueden registrar el depósito
          <b>no aparecen en esta tabla</b>, porque su solicitud nunca llegó al servicio.</p>

          <h3>Qué señal evidencia el problema</h3>
          <p>El <b>tráfico</b>, que es una de las cuatro señales doradas (latencia, tráfico, errores, saturación). Es
          la única que muestra una anomalía, y la muestra con una caída abrupta y sostenida, no con un pico.</p>

          <h3>Por qué no dispara una alarma tradicional</h3>
          <ul>
            <li>Las alarmas clásicas se configuran sobre <b>umbrales superiores</b>: "latencia &gt; 2 s", "errores
            &gt; 1%", "CPU &gt; 80%". Acá <b>las cuatro métricas están bajando</b>, así que ninguna condición se
            cumple.</li>
            <li>Una caída de tráfico necesita un <b>umbral inferior</b> ("tráfico &lt; 100 sol/min en horario
            operativo") o, mejor, una <b>comparación contra la línea base histórica</b>: el mismo día y hora de la
            semana anterior. Es <b>detección de anomalía</b>, no de umbral.</li>
            <li>Se monitorea <b>el servidor</b> y no <b>al cliente</b>. Si el pedido no llega, el servidor no tiene
            nada que registrar. Hace falta monitoreo del lado del cliente o <b>pruebas sintéticas</b>: un robot que
            cada minuto registra un depósito de prueba desde afuera y alerta si falla.</li>
          </ul>

          <h3>Dónde está la falla (el corolario que suma)</h3>
          <p>Si las solicitudes no llegan al servicio, <b>el problema está aguas arriba</b>: DNS, el balanceador,
          un certificado TLS vencido, un cambio de red o de firewall, la pasarela de salida de la red de lockers, o la
          propia app de los transportistas. Mirar dentro del servicio no va a encontrar nada, porque el servicio está
          sano. Encima, el dato de que empieza a las 19:00 en punto sugiere un <b>cambio programado</b> o una tarea
          que corre a esa hora, no una degradación progresiva.</p>
          <div class="callout key">
            <div class="callout-title">La frase para la hoja</div>
            <p>"La latencia y los errores mejoraron porque <b>cayó el tráfico un 98%</b>: se está midiendo sobre casi
            ninguna solicitud. La señal que evidencia el problema es <b>el tráfico</b>, y no dispara alarma porque las
            alarmas están puestas sobre umbrales <b>superiores</b> y todas las métricas bajan; hace falta una alarma
            de <b>caída respecto de la línea base</b> más pruebas sintéticas, y la falla está <b>aguas arriba</b> del
            servicio."</p>
          </div>
        </details>

        <h2>2) Integración con el proveedor de avisos (12 puntos)</h2>
        <div class="card">
          <p>Al registrar un depósito, el servicio avisa al destinatario (SMS y correo con el código de retiro)
          mediante un <b>proveedor externo con API REST que no puede modificarse</b>. El proveedor es intermitente:
          da errores y a veces <b>tarda más de 30 segundos</b>; el servicio <b>agotó sus hilos de atención</b> y hubo
          <b>avisos duplicados</b>. El negocio aceptó que el aviso sea <b>diferido</b>. ¿Qué mecanismo propondría?
          Describa el flujo e indique cómo resuelve (i) la intermitencia, (ii) la falla del que procesa en medio del
          procesamiento, (iii) los duplicados y (iv) los que nunca pueden procesarse.</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.2</summary>
          <h3>Mecanismo</h3>
          <p><b>Mensajería asincrónica con un broker de colas</b> (RabbitMQ) y un <b>worker</b> de avisos separado del
          servicio que atiende a los transportistas. La clave es que la llamada al proveedor <b>sale del camino
          sincrónico</b>: el negocio ya aceptó que el aviso sea diferido, así que no hay motivo para que el
          transportista espere por un tercero intermitente.</p>
          ${APP.uml(`flowchart LR
    T["App del transportista"] -->|"HTTPS"| S["Servicio II<br/>Depositos y Retiros"]
    S -->|"1. guarda en BD + outbox"| DB[("BD Servicio II")]
    S -->|"2. publica AvisoPendiente<br/>AMQP 5672"| B{{"«broker» RabbitMQ<br/>cola avisos"}}
    B -->|"3. consume"| W["Worker de avisos<br/>xN instancias"]
    W -->|"4. POST /sms  POST /mail<br/>timeout 3s + reintentos + circuit breaker"| P["«externo» Proveedor REST<br/>SMS y correo"]
    W -->|"5. ACK tras exito"| B
    B -->|"tras N fallos"| DLQ{{"DLQ avisos<br/>+ alerta"}}
    W -->|"registra aviso enviado"| DB`, "Flujo del aviso diferido")}
          <ol>
            <li>El transportista registra el depósito. El servicio <b>guarda en su base</b> y, en la misma
            transacción, escribe el aviso en una tabla <b>outbox</b>.</li>
            <li>Responde <b>al instante</b> al transportista: el locker abre y la operación termina. Ya no depende del
            proveedor.</li>
            <li>Un <b>job programado</b> (tipo cron, cada pocos segundos) lee el outbox y <b>publica el mensaje</b>. El outbox existe para que no pase que se guarde el depósito y se pierda el aviso, o al revés.</li>
            <li><b>Una cola por canal</b>: <code>avisos.sms</code> y <code>avisos.email</code>, alimentadas desde un mismo <i>topic</i>. Así cada canal <b>se reintenta por separado</b>: si el SMS salió y el correo falló, el reintento <b>no reenvía el SMS</b>. Con una sola cola para los dos, cada reintento duplica el que ya había salido.</li>
            <li>El <b>worker</b> consume el mensaje y llama a la API REST del proveedor.</li>
            <li>Si sale bien, <b>da el ACK</b> y el broker borra el mensaje.</li>
          </ol>

          <h3>(i) La intermitencia del proveedor al llamarlo</h3>
          <ul>
            <li><b>Timeout corto y explícito</b> (3 a 5 segundos, nunca los 30 que tarda el proveedor): si no contesta,
            se corta y se reintenta después. <b>Esto es lo que resuelve el agotamiento de hilos</b>, porque ningún hilo
            queda bloqueado medio minuto.</li>
            <li><b>Reintentos con espera creciente</b> (backoff exponencial: 1 s, 2 s, 4 s, 8 s), para no rematar a un
            proveedor que ya está en problemas.</li>
            <li><b>Circuit breaker</b>: si falla un porcentaje alto de llamadas seguidas, se abre y <b>deja de
            llamar</b> por un rato; después prueba con una sola llamada. Evita gastar el worker contra un servicio
            caído.</li>
            <li>Y la razón de fondo: aunque el proveedor tarde 30 s, <b>eso ya no le pega al transportista</b>, porque
            la espera ocurre en el worker y no en el hilo que atiende la operación.</li>
          </ul>

          <h3>(ii) Si el que procesa falla en medio del procesamiento</h3>
          <ul>
            <li><b>ACK manual y posterior</b>: el worker confirma el mensaje <b>recién después</b> de que el proveedor
            respondió bien, nunca al recibirlo.</li>
            <li>Si el worker muere antes del ACK, el broker <b>no borró el mensaje</b> y lo <b>reentrega</b> a otro
            worker. No se pierde ningún aviso.</li>
            <li>Los mensajes se declaran <b>persistentes</b> y la cola <b>durable</b>, para que sobrevivan también a
            un reinicio del propio broker.</li>
          </ul>

          <h3>(iii) Los pedidos duplicados</h3>
          <ul>
            <li><b>Idempotencia</b>, que es obligatoria justamente <b>por culpa de (ii)</b>: el broker garantiza
            <b>al menos una</b> entrega, no exactamente una, así que las reentregas son normales y van a pasar.</li>
            <li>Se implementa con una <b>clave de idempotencia</b> por aviso — por ejemplo
            <code>id_deposito + tipo_aviso</code> (SMS o correo) — y una tabla <code>AVISO_ENVIADO</code> con esa clave
            <b>UNIQUE</b>.</li>
            <li>Antes de llamar al proveedor, el worker verifica la clave; si ya está, <b>descarta el mensaje y da el
            ACK</b> sin reenviar nada. El resultado de procesar dos veces es el mismo que procesar una.</li>
            <li>Esto también explica <b>los duplicados que ya hubo</b>: se reintentaba sin clave de idempotencia.</li>
          </ul>

          <h3>(iv) Los que nunca pueden procesarse</h3>
          <ul>
            <li>Después de <b>N reintentos</b> (5, por ejemplo), el mensaje se manda a una <b>DLQ</b> (cola de mensajes
            muertos) en vez de reintentarse para siempre.</li>
            <li>Así <b>no bloquea la cola principal</b> y el resto de los avisos sigue saliendo.</li>
            <li><b>Alerta cuando la DLQ tiene mensajes</b>, con revisión manual y posibilidad de reprocesar. Una DLQ
            que nadie mira es un cementerio.</li>
            <li>Casos típicos que terminan ahí: número de teléfono inválido, correo inexistente, destinatario dado de
            baja. Son errores que <b>no se arreglan reintentando</b>.</li>
          </ul>
          <p class="mini"><b>Cierre:</b> el costo de esta decisión es que el aviso <b>deja de ser inmediato</b> y que
          se suma un broker a operar y monitorear. El negocio ya aceptó lo primero, y lo segundo se paga con el largo
          de la cola como métrica y la alerta de DLQ.</p>
        </details>

        <h2>3) Caché del mapa y las fichas (12 puntos)</h2>
        <div class="card">
          <p>800 puntos de retiro en un mapa. La <b>ficha</b> (datos, horarios, servicios, tipos de casillero y tarifas
          vigentes) y la <b>cantidad de casilleros libres por tipo</b> se consultan <b>25.000 veces por minuto</b> en
          los picos, <b>85% sobre los mismos 100 puntos</b>, y la base del Servicio I <b>supera el 75% de CPU</b>. La
          ficha cambia pocas veces por semana, las tarifas una vez por mes (aunque pueden corregirse en cualquier
          momento) y los casilleros libres en segundos. La app también muestra <b>"Mis retiros"</b>, con datos
          personales y el código de retiro.</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.3a · Qué cachear y con qué expiración</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Dato</th><th>¿Se cachea?</th><th>Expiración</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><td><b>Ficha del punto</b> (datos, horarios, servicios, tipos de casillero)</td><td><b>Sí</b></td><td><b>1 a 24 h</b></td><td>Cambia "pocas veces por semana": es el caso ideal — muchísima lectura, casi nada de escritura. Un dato desactualizado unas horas no causa daño.</td></tr>
              <tr><td><b>Tarifas vigentes</b></td><td><b>Sí</b></td><td><b>5 a 15 min + invalidación explícita</b></td><td>Cambian una vez por mes, pero "pueden corregirse en cualquier momento": el TTL corto acota el daño y la invalidación lo elimina.</td></tr>
              <tr><td><b>Casilleros libres por tipo</b></td><td><b>NO</b></td><td>—</td><td><b>Cambian en cuestión de segundos.</b> Para que la caché no muestre datos viejos habría que refrescarla todo el tiempo: mucho procesamiento (consultas a la BD más escrituras en la caché) <b>sin ganancia real</b>; y con un TTL mayor el mapa mostraría como <b>libre un casillero ya ocupado</b>. Se consulta siempre la <b>fuente de verdad</b>.</td></tr>
              <tr><td><b>Validación de una reserva o un depósito</b></td><td><b>NO</b></td><td>—</td><td>Siempre contra la fuente de verdad: es una decisión operativa, no una lectura informativa.</td></tr>
              <tr><td><b>Lista de los 800 puntos del mapa</b> (id, nombre, coordenadas)</td><td><b>Sí</b></td><td><b>Horas, en CDN</b></td><td>Es prácticamente estática y la pide todo el mundo: se sirve desde el borde y ni toca el backend.</td></tr>
              <tr><td><b>"Mis retiros"</b> (datos personales + código de retiro)</td><td><b>NO</b></td><td>—</td><td><b>Dato personal y secreto, y distinto para cada usuario</b>: no se gana nada (no se repite entre usuarios) y se arriesga muchísimo. Se marca la respuesta como privada y sin almacenamiento, para que no quede en la CDN ni en proxies.</td></tr>
            </tbody>
          </table></div>
          <p><b>El cálculo que conviene escribir:</b> el 85% de 25.000 por minuto son <b>21.250 consultas por minuto
          sobre apenas 100 puntos</b>. Con la ficha cacheada 1 hora, esos 100 puntos generan <b>100 consultas por
          hora</b> contra la base en vez de 21.250 por minuto: una reducción de más del 99,9%, y ahí cae el 75% de
          CPU. Esa es la justificación numérica, no "mejora la performance".</p>
          <p class="mini"><b>Regla general que conviene dejar dicha:</b> el TTL se elige por <b>cuánto tolera
          desactualizarse cada dato</b>, no por un número parejo para todos. Por eso hay tres TTL distintos en la misma
          pantalla.</p>
        </details>
        <details class="qa">
          <summary>Solución — 2.3b · Dónde ubicarla y cómo evitar la tarifa vieja</summary>
          <h3>Dónde</h3>
          <ul>
            <li><b>Caché compartida en memoria (Redis), como componente aparte.</b> Es lo central de la respuesta: los
            servicios corren en <b>varias instancias</b>, así que una caché local en la memoria de cada instancia
            tendría <b>N copias distintas</b> y la invalidación sería imposible de garantizar — borrás en una y las
            otras siguen devolviendo lo viejo.</li>
            <li><b>CDN / caché HTTP en el borde</b> para lo verdaderamente estático y público: la lista de puntos del
            mapa, imágenes, el código de la app web. Descarga el ancho de banda y acerca el contenido al usuario.</li>
            <li><b>Caché del navegador</b> para recursos estáticos versionados.</li>
            <li><b>No</b> poner la ficha personalizada ni "Mis retiros" en CDN: es caché compartida.</li>
          </ul>
          <h3>El flujo normal de lectura, antes de hablar de invalidación</h3>
          <p>La aplicación <b>consulta primero la caché</b>; si el dato <b>no está o venció</b>, recién ahí lo lee de
          la base y lo guarda en la caché con su TTL para la próxima consulta. Eso es el patrón <i>cache-aside</i>, y
          es la base de todo lo que sigue.</p>
          <h3>Cómo evitar informar una tarifa desactualizada tras una corrección</h3>
          <p><b>Invalidación activa en la escritura</b>, no esperar al vencimiento:</p>
          <ol>
            <li>Cuando el área comercial corrige una tarifa, el Servicio I, <b>en la misma operación</b>, invalida o
            actualiza directamente la clave de esa tarifa al <b>confirmar la transacción</b>: <code>tarifas:punto:123</code>
            y <code>ficha:punto:123</code>, más las claves de la tarifa general si se tocó esa.</li>
            <li>La siguiente consulta encuentra un fallo de caché, va a la base y <b>repuebla con el valor nuevo</b>
            — el mismo flujo de lectura de arriba, sin nada especial.</li>
            <li>Alternativa equivalente: <b>versionar la clave</b> (<code>punto:123:v8</code>) y subir la versión al
            corregir; las claves viejas quedan huérfanas y vencen solas.</li>
            <li>Si la corrección la hace un servicio distinto del que cachea, el aviso viaja por un <b>evento</b>
            (<code>TarifaCorregida</code>) al que la caché se suscribe.</li>
            <li><b>Si la ficha también está en la CDN, se purga esa URL</b> en el mismo paso — la invalidación de
            Redis no alcanza para lo que ya quedó cacheado en el borde.</li>
          </ol>
          <p class="mini"><b>El matiz que vale:</b> el TTL corto <b>acota</b> el problema (como mucho 15 minutos de
          tarifa vieja), la invalidación lo <b>elimina</b>. Se usan los dos: la invalidación como mecanismo principal y
          el TTL como red de seguridad por si un evento se pierde. Y el otro lado: aunque se informe mal la tarifa, el
          <b>importe cobrado</b> no se recalcula desde la caché — se congela en el depósito, que es el punto 1.3.</p>
        </details>
        <details class="qa">
          <summary>Solución — 2.3c · Cómo comprobarla, qué riesgos trae</summary>
          <h3>Cómo comprobaría que cumple su objetivo</h3>
          <ul>
            <li><b>Tasa de aciertos</b> (<i>hit ratio</i>): es la métrica propia de la caché. Con el 85% concentrado en
            100 puntos, debería estar <b>por encima del 90%</b>. Si da bajo, el TTL es muy corto o la clave está mal
            elegida.</li>
            <li><b>CPU de la base del Servicio I</b>: tiene que bajar del 75% a un valor cómodo. Es el síntoma que
            originó todo, así que es la prueba de que funcionó.</li>
            <li><b>Consultas por minuto contra la base</b>: la caída esperable es de órdenes de magnitud.</li>
            <li><b>Latencia p95</b> de la ficha vista por el usuario (no el promedio).</li>
            <li>Medir <b>antes y después</b>, en el mismo horario pico, para poder comparar contra la línea base.</li>
          </ul>
          <h3>Qué riesgos introduce y cómo se mitigan</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Riesgo</th><th>Mitigación</th></tr></thead>
            <tbody>
              <tr><td><b>Datos obsoletos</b>: mostrar una tarifa o un horario viejo</td><td>TTL por tipo de dato + invalidación en la escritura. Y el importe cobrado se congela en el depósito, no se lee de la caché.</td></tr>
              <tr><td><b>Fuga de datos personales</b>: que "Mis retiros" o el código de retiro queden en una caché compartida y se le muestren a otro usuario</td><td>No cachear lo privado; marcar esas respuestas como privadas y sin almacenamiento; separar claves por usuario si alguna vez hiciera falta.</td></tr>
              <tr><td><b>Estampida</b>: al vencer la clave de un punto muy consultado, miles de solicitudes van juntas a la base y la tiran justo en el pico</td><td>Que <b>una sola</b> solicitud repueble la clave y las demás esperen o reciban el valor viejo; refresco anticipado antes del vencimiento; TTL con pequeña variación aleatoria para que no venzan todas juntas.</td></tr>
              <tr><td><b>La caché pasa a ser punto único de falla</b>: si Redis se cae, las 25.000 consultas por minuto van derecho a la base</td><td>Redis replicado; y que la aplicación <b>degrade</b>, o sea que siga funcionando contra la base (más lenta) si la caché no responde, en vez de dar error.</td></tr>
              <tr><td><b>Mayor complejidad</b>: un componente más que operar, monitorear y razonar</td><td>Se acepta explícitamente y se monitorea: hit ratio, memoria y expulsiones de Redis.</td></tr>
            </tbody>
          </table></div>
        </details>

        <h2>4) Arquitectura del lanzamiento (18 puntos)</h2>
        <div class="card">
          <p>Primer lanzamiento del sistema completo con <b>5 desarrolladores y 5 meses</b>. En campañas de ventas el
          <b>Servicio II recibe hasta 6 veces</b> su carga habitual, el <b>Servicio I cambia poco</b> y el
          <b>Servicio III</b> maneja datos personales y medios de pago y <b>podría reutilizarse en otros productos</b>.
          Se accede desde web y app móvil (destinatarios), app móvil (transportistas, que operan en
          <b>subsuelos y estaciones con conectividad inestable</b>) y un panel web (<b>operadores de PaqueRed y de
          empresas de logística</b>). Los servicios corren en varias instancias detrás de un balanceador.</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.4a · Monolito modular o microservicios</summary>
          <div class="callout warn">
            <div class="callout-title">Leé esto antes de elegir una palabra</div>
            <p>La cátedra lo aclaró textual al corregir este punto: <b>"NO se tomó como válido nada que no sea un
            atributo de calidad de la ISO"</b>. "Time to market", <b>el costo</b> y "es lo más moderno" <b>no son
            atributos</b>. El equipo (5 personas) y el plazo (5 meses) son <b>datos del contexto</b>: se consideran,
            pero no reemplazan al atributo — van como evidencia dentro de la justificación de un atributo, nunca como
            el atributo en sí.</p>
          </div>
          <p><b>Las dos opciones son defendibles</b> si están bien justificadas con atributos definidos. La cátedra
          desarrolla las dos; acá van completas, para que entiendas <b>cómo se defiende cada una</b> y no memorices
          sólo el resultado.</p>

          <h3>Opción A — Servicios de granularidad gruesa (la que propone la cátedra)</h3>
          <p>Una <b>arquitectura de servicios</b>, pero de <b>granularidad gruesa</b>: los <b>tres servicios que ya
          están en el enunciado</b> (Puntos y Lockers, Depósitos y Retiros, Personas y Transportistas), <b>sin llegar
          a nanoservicios</b> — no se parte cada entidad en un servicio aparte, se respeta el corte natural que el
          propio enunciado ya dio.</p>
          <ul>
            <li><b>Escalabilidad</b> — <i>capacidad de atender más carga agregando recursos</i>. En campañas, el
            Servicio II recibe hasta <b>6 veces</b> su carga habitual; se escala <b>horizontalmente sólo ese
            servicio</b>, sin pagar de más por escalar Puntos y Lockers, que casi no cambia.</li>
            <li><b>Seguridad</b> — <i>confidencialidad, integridad y disponibilidad de la información</i>. El Servicio
            III maneja <b>datos personales y medios de pago</b>; aislarlo en su propio proceso y su propia base
            <b>reduce la exposición</b> y permite controles específicos (red privada, cifrado) que no hace falta
            aplicarle al resto.</li>
            <li><b>Reusabilidad / Interoperabilidad</b> — <i>capacidad de usar un componente en otros sistemas</i>. El
            Servicio III "<b>podría reutilizarse en otros productos</b>" — frase textual del enunciado — y eso sólo es
            directo si ya es un servicio con su propia API, no un módulo enterrado dentro de un monolito.</li>
            <li><b>Disponibilidad</b> — <i>capacidad de estar operativo cuando se lo necesita</i>. Una falla en el
            Servicio I o en el III <b>no debe impedir registrar depósitos</b>: si están separados, un problema en uno
            no tira abajo a los demás; en un monolito, una excepción no controlada puede afectar al proceso entero.</li>
          </ul>
          <p class="mini"><b>El costo que hay que reconocer:</b> más infraestructura para operar (tres despliegues,
          tres bases, observabilidad distribuida), consistencia eventual entre servicios, y la complejidad de red que
          viene con cualquier llamada entre ellos — todo eso con sólo <b>5 personas</b>.</p>

          <h3>Opción B — Monolito modular (la contrapartida, también válida)</h3>
          <p><b>Monolito modular</b>, con tres módulos que respetan los mismos límites (Puntos y Lockers, Depósitos y
          Retiros, Personas y Transportistas) y <b>un esquema de base separado por módulo</b>, preparado para extraer
          servicios después.</p>
          <ul>
            <li><b>Mantenibilidad</b> — <i>facilidad para modificar el sistema</i>. <b>Un único código y un único
            despliegue</b>: con 5 desarrolladores, coordinar un solo pipeline es muchísimo más simple que coordinar
            tres servicios independientes.</li>
            <li><b>Eficiencia de desempeño</b> — <i>uso de recursos para la función que cumple</i>. Las llamadas entre
            módulos son <b>en memoria</b>, sin la latencia de red que tendría la misma llamada entre microservicios.</li>
          </ul>
          <p class="mini"><b>Lo que se reconoce que se pierde, y hay que decirlo:</b> <b>escalabilidad</b> — se escala
          <b>todo el bloque</b> aunque sólo el Servicio II lo necesite — y <b>disponibilidad</b> — una falla no
          controlada <b>afecta a todos los módulos</b> a la vez, porque comparten el mismo proceso.</p>
          <div class="callout key">
            <div class="callout-title">El trade-off de cada una, en una frase</div>
            <p><b>Servicios:</b> "Gano escalabilidad granular, seguridad por aislamiento y reusabilidad del Servicio
            III, resignando simplicidad operativa — con 5 personas, sostener tres despliegues es un costo real."</p>
            <p><b>Monolito modular:</b> "Gano mantenibilidad y eficiencia de desempeño con un equipo chico, resignando
            escalado granular y aislamiento de fallas — escalo y despliego todo junto, aceptando que eso cuesta más
            infraestructura de la estrictamente necesaria para el Servicio II."</p>
            <p class="mini">Cualquiera de las dos frases, completa y con el atributo definido, cierra el punto. Lo que
            no cierra el punto es elegir una palabra sin decir qué se gana <b>y</b> qué se pierde.</p>
          </div>
        </details>
        <details class="qa">
          <summary>Solución — 2.4b · Diagrama de componentes y despliegue</summary>
          ${APP.uml(`flowchart TB
    subgraph CLI["Clientes"]
      W["Sitio web<br/>destinatarios<br/>«liviano desacoplado»"]
      AD["App movil<br/>destinatarios<br/>«hibrida»"]
      AT["App movil<br/>transportistas<br/>«hibrida offline-first»"]
      PO["Panel web<br/>operadores<br/>«pesado / SPA»"]
    end
    CDN["«CDN»<br/>estaticos, mapa, imagenes"]
    LB["«balanceador»<br/>HTTPS 443<br/>health checks"]
    GW["«API Gateway»<br/>valida JWT, rate limit<br/>termina TLS"]
    subgraph APP["Nodo de aplicacion — N instancias, autoescalado"]
      M1["Modulo I<br/>Puntos y Lockers"]
      M2["Modulo II<br/>Depositos y Retiros"]
      M3["Modulo III<br/>Personas y Transportistas"]
    end
    WK["Worker de avisos<br/>xN"]
    RD[("«cache» Redis<br/>fichas, tarifas, libres")]
    BR{{"«broker» RabbitMQ<br/>AMQP 5672"}}
    DB1[("BD Servicio I")]
    DB2[("BD Servicio II<br/>+ replica de lectura")]
    DB3[("BD Servicio III<br/>red privada<br/>cifrada en reposo")]
    OS[("«object storage»<br/>adjuntos y fotos")]
    PG["«externo»<br/>Pasarela de pagos"]
    PV["«externo»<br/>Proveedor SMS y correo"]
    W --> CDN
    AD --> CDN
    PO --> CDN
    CDN --> LB
    AT -->|"HTTPS + cola local<br/>de sincronizacion"| LB
    LB --> GW
    GW --> M1
    GW --> M2
    GW --> M3
    M1 --> RD
    M1 --> DB1
    M2 --> DB2
    M2 --> BR
    M2 -->|"sincronico<br/>timeout + circuit breaker"| PG
    M3 --> DB3
    M2 --> OS
    BR -->|"xN, segun<br/>profundidad de cola"| WK
    WK -->|"timeout 3s, reintentos,<br/>circuit breaker"| PV
    BR -.->|"tras N fallos"| DLQ{{"DLQ + alerta"}}`, "Componentes y despliegue — monolito modular")}
          <h3>Qué hay que saber explicar de cada parte</h3>
          <p class="mini">Esto es lo mínimo que se espera ver en este punto, en el orden en que conviene explicarlo:</p>
          <ul>
            <li><b>Clientes:</b> cuatro — web y app de destinatarios, app de transportistas, panel web — y
            <b>todos consumen la misma API</b> a través del gateway. Cada uno con su tipo de cliente justificado (ver
            2.4c). La app de transportistas es la única con <b>almacenamiento local y sincronización</b>, por la
            conectividad inestable. <i>(Opcional: un <b>BFF</b> por tipo de cliente, si cada uno necesitara una forma
            muy distinta de los mismos datos — acá no hace falta, los tres piden cosas parecidas.)</i></li>
            <li><b>Exposición, como único punto de entrada:</b> <b>CDN</b> para estáticos, mapa y la ficha pública ·
            <b>balanceador L7</b> con HTTPS 443 y <b>health checks</b> · <b>API Gateway</b>, que <b>centraliza
            autenticación, rate limiting y ruteo</b> — valida el JWT <b>una sola vez</b> y recién ahí reenvía.</li>
            <li><b>Escalado:</b> <b>cada servicio corre en N instancias stateless</b>, con health checks. El Servicio
            II escala horizontalmente en campañas (el x6); los <b>workers escalan según la profundidad de la
            cola</b> — si se acumulan mensajes de avisos, se suman más workers, no más instancias de servicio.</li>
            <li><b>Como la propuesta es monolito modular, no microservicios:</b> va el <b>balanceador delante de las
            N instancias del bloque</b> entero (lo que se ve en el diagrama). Si en cambio hubieras elegido
            microservicios, acá iría un <b>Service Registry</b> (Eureka, Consul) y el balanceo lo haría el gateway
            consultándolo — ver la Sección 14 del apunte.</li>
            <li><b>Almacenamiento:</b> <b>una base de datos por servicio, sin FK entre bases</b> (punto 1.2b). La del
            Servicio II con <b>réplica de lectura</b> para reportes. La del Servicio III en <b>red privada</b>, con
            sus datos <b>cifrados en reposo</b> y los <b>medios de pago tokenizados</b> — nunca el número real de
            tarjeta, sólo un token que representa al medio de pago. <b>Caché distribuida (Redis)</b> para el Servicio
            I (punto 3).</li>
            <li><b>Integración:</b> las <b>colas de avisos con sus workers</b>, y el <b>proveedor de mensajes como
            sistema externo</b> — coherente con lo resuelto en el punto 2.2. Pasarela de pagos también como externo,
            sincrónica, con timeout y circuit breaker.</li>
            <li><b>Operadores de empresas de logística ven sólo su información:</b> no es un componente nuevo, es una
            regla de <b>autorización por atributo</b>: el token lleva la <b>empresa</b> a la que pertenece el
            operador (ver la sección "Qué lleva adentro un JWT" del apunte), y cada consulta del panel se <b>filtra
            por ese atributo en el servidor</b> — nunca ocultando datos sólo en la pantalla.</li>
            <li><b>Object storage</b> para adjuntos y fotos de entrega: en la base va la dirección, nunca el archivo.</li>
          </ul>
          <p class="mini"><b>Si te piden el diagrama a mano:</b> dibujá primero las tres columnas — clientes, borde
          (CDN, balanceador, gateway), aplicación — y recién después bases y externos abajo. Rotulá <b>todos</b> los
          conectores con el protocolo y el puerto (HTTPS 443, AMQP 5672) y poné el <b>xN</b> en lo que escala. Y
          revisá que tu diagrama sea <b>coherente</b> con lo que respondiste en 2.2, 2.3 y 2.4a — es uno de los puntos
          que la cátedra marca explícito.</p>
        </details>
        <details class="qa">
          <summary>Solución — 2.4c · Tipo de cliente del panel y de la app de transportistas</summary>
          <h3>Panel de operadores: cliente pesado (SPA), consumiendo la misma API que las apps</h3>
          <p>El requerimiento 3 pide "auditar el uso de la red y <b>ofrecer indicadores</b>": es un <b>tablero</b> que
          el operador mira durante toda su jornada, con filtros, gráficos y auditoría. Atributos (los tres que
          desarrolla la cátedra):</p>
          <ul>
            <li><b>Usabilidad</b> — <i>facilidad y eficiencia de uso</i>. Una SPA actualiza <b>solo la parte que
            cambió</b> sin recargas completas: con un tablero tan interactivo (indicadores, filtros, auditoría), la
            experiencia es mucho más fluida.</li>
            <li><b>Escalabilidad</b> — <i>atender más usuarios agregando recursos</i>. El <b>armado de la vista lo
            paga el navegador del operador, no el servidor</b>: sumar operadores no exige sumar capacidad de cómputo
            del lado del backend para renderizar pantallas.</li>
            <li><b>Mantenibilidad</b> — <i>facilidad para modificar el sistema</i>. Front y back quedan
            <b>separados sobre un contrato de API estable</b>, y las reglas de negocio <b>no se duplican</b> entre
            clientes: viven una sola vez en el backend.</li>
          </ul>
          <p class="mini"><b>El detalle que suma, y que casi nadie dice:</b> el panel <b>no necesita SEO</b> —es de
          uso interno, nadie lo busca en Google— así que esa desventaja clásica del cliente pesado <b>acá no
          aplica</b>. Decirlo muestra que pensaste el trade-off completo, no que descartaste una contra sin mirarla.</p>
          <p class="mini"><b>Alternativa también válida:</b> <b>cliente liviano desacoplado</b> (vista generada en el
          servidor, consumiendo la misma API), si priorizás <b>una sola base de código</b> con un equipo tan chico. Lo
          que inclina hacia pesado acá es específicamente el tablero de indicadores, no una regla fija.</p>

          <h3>App de transportistas: híbrida, con diseño offline-first</h3>
          <p>Lo determinante <b>no es híbrida contra nativa</b>: es el <b>diseño offline</b>. Un transportista en un
          subsuelo no puede quedarse sin poder registrar el depósito.</p>
          <ul>
            <li><b>Disponibilidad</b> — <i>capacidad de operar cuando se la necesita</i>. En subsuelos y estaciones
            sin señal, la app guarda los depósitos en <b>almacenamiento local</b> y los sincroniza al recuperar
            conectividad. <b>Esto lo resuelve el diseño offline, no la tecnología nativa o híbrida</b> — ojo con esa
            confusión, porque una app nativa sin diseño offline sigue sin funcionar en el subsuelo.</li>
            <li><b>Portabilidad</b> — <i>capacidad de ejecutarse en distintas plataformas</i>. Una <b>sola base de
            código para Android e iOS</b>; con 5 desarrolladores y 5 meses, es la diferencia entre un cronograma que
            cierra y uno que no.</li>
            <li><b>Mantenibilidad</b> — <i>facilidad para modificar el sistema</i>. Un <b>solo equipo</b> mantiene la
            app; los plugins dan acceso a <b>cámara</b> (lectura de códigos), <b>almacenamiento local</b> y
            <b>notificaciones</b> sin tener que escribir ese acceso dos veces (una por plataforma).</li>
          </ul>
          <p><b>El detalle que no podés olvidar en la justificación:</b> las operaciones que se reenvían al
          sincronizar <b>deben ser idempotentes</b> — con un <b>identificador generado en el dispositivo</b> — para no
          duplicar depósitos si la red falla a mitad de un reenvío.</p>
          <p class="mini"><b>Cuándo sí conviene nativa:</b> si hiciera falta un acceso a hardware <b>muy exigente o
          reciente</b> — por ejemplo, abrir el locker por <b>Bluetooth con baja latencia</b> — ahí la capa intermedia
          de una híbrida empieza a notarse y nativa pasa a ser preferible, aceptando el doble de desarrollo.</p>
        </details>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Para seguir</div>
          <p>Si algo de acá no te cerró, está explicado desde cero en el apunte de fundamentos.</p>
          <button class="btn" data-go="p2-fundamentos" type="button">Ir al apunte de fundamentos</button>
        </div>
      `;
    },
  });
})();
