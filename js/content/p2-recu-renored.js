/* ============================================================
   P2 · RECUPERATORIO — RenoRed (drones). Enunciado armado + resuelto.
   Temas: Modelado de Datos + Arquitectura Parte II
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-recu-renored",
    title: "🔥 Recu · RenoRed (drones)",
    tag: "🔥",
    group: "Exámenes reales resueltos (P2)",
    resumen: "El contexto del recu con los 4 pilares resueltos: datos, arquitectura II, dominio y arquitectura I",
    keywords: ["recuperatorio", "renored", "dron", "drone", "base operativa", "telemetria", "controlador de base", "autoridad aeronautica", "offline", "series de tiempo", "dominio", "patrones", "state", "strategy", "adapter", "solid", "capas", "api rest", "secuencia", "der", "3fn", "desnormalizacion", "metricas", "cola", "idempotencia", "cache", "monolito", "despliegue"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Simulacro de recuperatorio</div>
          <h1>RenoRed — entregas con drones</h1>
          <p class="lead">Un contexto real de examen, con el enunciado <b>armado en el molde exacto</b> de los dos
          parciales de 2026 y resuelto. Cubre los <b>cuatro pilares</b> que suele tomar un recuperatorio: Modelado de
          Datos, Arquitectura Parte II, <b>Modelo de Dominio</b> y <b>Arquitectura Parte I</b>. Los dos primeros son los
          que más se repiten y van primero.</p>
        </div>

        <div class="callout key no-print-modelo">
          <button class="btn js-print" type="button">Imprimir el recu resuelto (A4)</button>
        </div>

        <div class="callout warn no-print-modelo">
          <div class="callout-title">Leé esto antes</div>
          <p>El enunciado de los puntos <b>se armó calcando la estructura</b> de los parciales de martes y miércoles de
          2026 sobre un contexto real. El <b>contexto es real</b>; los puntos son una <b>reconstrucción fundada</b>:
          los dos parciales de 2026 son la misma plantilla rellenada con otro dominio.</p>
          <p class="mini"><b>Condición:</b> 60% en <b>cada</b> tema por separado. No se compensan.
          <b>Resolvé antes de abrir las soluciones.</b> 50 minutos cada tema.</p>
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
              <tr><td>"la demanda se <b>multiplica por quince</b>" en 3 semanas</td><td><b>Nube + autoescalado</b>. Comprar hardware para el pico sería pagarlo 11 meses al pedo. Argumento de <b>costo</b> y <b>elasticidad</b>.</td></tr>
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
          mantenimiento, fuera de servicio) y <b>debe conocerse el estado que tuvo a lo largo del tiempo</b>.</p>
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
          <b>reportarse a la Autoridad Aeronáutica</b> mediante su API REST.</p>
          <p><b>Servicio III — Gestión de Comercios y Destinatarios.</b> Administra comercios adheridos (CUIT, razón
          social, rubro), sus planes de suscripción con descuento sobre la tarifa, destinatarios y medios de pago
          tokenizados.</p>
        </div>

        <h1 class="sec">Punto 1 · Modelado de datos (50 puntos)</h1>

        <h2>1) Diseñe el modelo de datos del Servicio I (30 puntos)</h2>
        <div class="card">
          <p>Indique los <b>supuestos</b> que considere necesarios y <b>justifique las decisiones más importantes en
          formato de viñetas, con un renglón como máximo</b> por justificación.</p>
        </div>
        <details class="qa">
          <summary>Solución — DER del Servicio I</summary>
          ${APP.uml(`erDiagram
    TIPO_ZONA ||--o{ BASE_OPERATIVA : clasifica
    BASE_OPERATIVA ||--|{ HORARIO_OPERACION : "tiene (1,N)"
    BASE_OPERATIVA ||--o{ BASE_HABILITACION : posee
    HABILITACION ||--o{ BASE_HABILITACION : "se otorga en"
    BASE_OPERATIVA ||--|{ DRON : "aloja (1,N)"
    BASE_OPERATIVA ||--|| CONTROLADOR_BASE : "tiene (1,1)"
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
      string altura
      string localidad "NOT NULL"
      string provincia
      decimal latitud "DECIMAL(9,6) NOT NULL"
      decimal longitud "DECIMAL(9,6) NOT NULL"
      string zona_horaria "NOT NULL - IANA"
      string estado "CHECK (ACTIVA, INACTIVA, EN_OBRA)"
    }
    CONTROLADOR_BASE {
      int id_controlador PK
      int id_base FK "UNIQUE NOT NULL - relacion 1 a 1"
      string nro_serie "UNIQUE NOT NULL"
      string version_firmware
      datetime ultima_sincronizacion "NULL - ver justificacion"
      string estado "CHECK (EN_LINEA, FUERA_DE_LINEA, BAJA)"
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
      string organismo "Autoridad Aeronautica"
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
      int id_base FK "NOT NULL - base de asiento"
      string modelo "NOT NULL"
      int autonomia_minutos "NOT NULL"
      decimal carga_maxima_kg "NOT NULL"
      string estado_operativo "CHECK (OPERATIVO, EN_REPARACION, BAJA)"
      date fecha_alta
    }
    MANTENIMIENTO {
      int id_mantenimiento PK
      int id_dron FK "NOT NULL"
      datetime fecha "NOT NULL"
      string tipo "CHECK (PREVENTIVO, CORRECTIVO) NOT NULL"
      string tecnico "NOT NULL - ver supuesto 2"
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
      string motivo
    }
    FRANJA_HORARIA {
      int id_franja PK
      string nombre "UNIQUE NOT NULL - DIURNA, NOCTURNA, PICO"
      time hora_desde
      time hora_hasta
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
            <li>Un dron tiene una <b>base de asiento</b> fija; si pudiera reasignarse entre bases, haría falta un historial de asignación.</li>
            <li>El técnico del mantenimiento se guarda en el Servicio I; si fuera personal de la empresa sería del Servicio III y no se referencia con FK entre bases.</li>
            <li>No puede haber dos tarifas vigentes a la vez para la misma base, tipo de zona y franja.</li>
            <li>Las habilitaciones las otorga la Autoridad Aeronáutica y vencen, por eso llevan vigencia.</li>
            <li>Los horarios de operación se repiten todas las semanas; los feriados no se modelan.</li>
          </ul>

          <h3>Justificaciones (una línea cada una)</h3>
          <ul>
            <li><b>HORARIO_OPERACION es entidad propia</b> porque el enunciado dice "una o más franjas por día": varias filas por base y día.</li>
            <li><b>Habilitaciones en catálogo + tabla intermedia</b> porque son "de un catálogo" y una base tiene varias (N:M).</li>
            <li><b>La tabla intermedia lleva vigencia desde-hasta</b> porque una habilitación aeronáutica vence y se renueva: es un atributo <b>de la relación</b>, no de la habilitación.</li>
            <li><b>TIPO_ZONA es entidad y no texto</b> porque la tarifa se define "según el tipo de zona": necesita ser referenciable con una FK.</li>
            <li><b>TIPO_BATERIA es catálogo</b> (capacidad y ciclos máximos) para que esos datos no se repitan en cada batería.</li>
            <li><b>ciclos_usados va en BATERIA</b>, no en el tipo: es el desgaste propio de cada unidad física.</li>
            <li><b>ESTADO_DRON con desde/hasta</b> porque pide "conocer el estado que tuvo a lo largo del tiempo".</li>
            <li><b>CONTROLADOR_BASE es entidad 1 a 1 con la base</b> porque es un equipo físico con número de serie y firmware propios, que se mantiene y se reemplaza.</li>
            <li><b>ultima_sincronizacion en el controlador</b> para detectar bases con conectividad caída, que es un requisito operativo del enunciado.</li>
            <li><b>MANTENIMIENTO es entidad separada</b> porque es un "historial": varios por dron.</li>
            <li><b>matricula UNIQUE con PK subrogada</b>, para que un cambio de matrícula no se propague a todas las FK.</li>
            <li><b>TARIFA con id_base NULL = tarifa general de la red</b>: una sola entidad resuelve general y propias.</li>
            <li><b>La precedencia de la tarifa de la base es lógica de negocio</b>, no del modelo.</li>
            <li><b>La telemetría NO está en el Servicio I</b>: pertenece al vuelo, o sea al Servicio II, y por volumen va a una base de series de tiempo.</li>
            <li><b>Sin FK a otros servicios</b>: cada servicio tiene su propia base.</li>
          </ul>

          <div class="callout warn">
            <div class="callout-title">Los cinco errores que te pueden costar el punto</div>
            <ul>
              <li>Meter <b>capacidad y ciclos máximos en BATERIA</b> en vez del tipo: redundancia, rompe 3FN.</li>
              <li>Guardar <b>un solo horario por base y día</b>: dice "una o más franjas".</li>
              <li>Guardar <b>solo el estado actual</b> del dron: pide el histórico.</li>
              <li>Olvidar el <b>Controlador de Base</b>: está nombrado en el contexto, es infraestructura, y va en el Servicio I.</li>
              <li>Poner la <b>vigencia de la habilitación en HABILITACION</b> en vez de en la tabla intermedia: la habilitación es un catálogo, lo que vence es la de <b>esa base</b>.</li>
            </ul>
          </div>
        </details>

        <h2>2) Sobre el DER del Servicio II (10 puntos)</h2>
        <div class="card">
          <p>Dado el DER del Servicio II, responda <b>Sí o No y justifique brevemente</b> (1 o 2 renglones).
          <b>a)</b> ¿Se encuentra <code>VUELO</code> en tercera forma normal? <b>b)</b> ¿Es correcto que las entidades
          de este servicio tengan claves foráneas hacia <code>DRON</code>, <code>TARIFA</code> y
          <code>COMERCIO</code>?</p>
          <p class="mini"><b>El DER que te van a dar va a tener esto</b> (es lo que tuvieron los dos parciales):
          <code>VUELO</code> con <code>cuit_comercio</code>, <code>razon_social_comercio</code>,
          <code>rubro_comercio</code>, y <code>cobro_intento1_fecha</code>, <code>cobro_intento1_resultado</code>,
          <code>cobro_intento2_…</code>, <code>cobro_intento3_…</code></p>
        </div>
        <details class="qa">
          <summary>Solución — 2a y 2b</summary>
          <h3>a) ¿VUELO en 3FN? NO — dos violaciones, hay que dar las dos</h3>
          <ol>
            <li><b>Dependencia transitiva (viola 3FN).</b> <code>razon_social_comercio</code> y
            <code>rubro_comercio</code> no dependen de <code>id_vuelo</code>: dependen de
            <code>cuit_comercio</code>, que es un atributo <b>no clave</b>. Si el mismo comercio hace mil envíos, la
            razón social se repite mil veces y una corrección deja filas contradictorias (<b>anomalía de
            modificación</b>). <b>Solución:</b> entidad <code>COMERCIO</code> — que el enunciado ya ubica en el
            <b>Servicio III</b>, así que en VUELO queda el CUIT como dato, sin FK por ser de otra base.</li>
            <li><b>Grupo repetitivo (ni siquiera llega a 1FN).</b> Los tres <code>cobro_intentoN</code> son el mismo
            atributo repetido con un número pegado al nombre. Si no cumple 1FN, no puede cumplir 3FN.
            <b>Solución:</b> entidad <code>INTENTO_COBRO</code> (id, id_vuelo FK, nro_intento, fecha, resultado), que
            además saca el límite de tres del esquema.</li>
          </ol>
          <p class="mini"><b>En dos renglones:</b> "No. Razón social y rubro dependen de cuit_comercio, que no es
          clave — dependencia transitiva, van a la entidad COMERCIO. Además los tres cobro_intentoN son un grupo
          repetitivo que viola 1FN y deben ser la entidad INTENTO_COBRO."</p>
          <p class="mini"><b>Otros candidatos que pueden meter en este DER:</b> si <code>VUELO</code> trae
          <code>modelo_dron</code> o <code>autonomia_dron</code>, también es dependencia transitiva (dependen de la
          matrícula). Y si la telemetría trae <code>id_comercio</code>, es redundante: se deduce del vuelo.</p>

          <h3>b) ¿FK hacia DRON, TARIFA y COMERCIO? NO</h3>
          <p>El enunciado dice que <b>cada servicio tiene su propia base de datos</b>. Una FK es una restricción de
          integridad referencial que el motor <b>solo puede verificar dentro de una misma base</b>. DRON y TARIFA son
          del Servicio I, COMERCIO del Servicio III.</p>
          <ul>
            <li>Se guarda el identificador como <b>un dato más</b>, <b>sin FK</b> ni integridad declarada.</li>
            <li>Se <b>copian los datos necesarios</b> al momento del vuelo — lo que pide el punto 3.</li>
            <li>Se consulta por <b>API</b> cuando hace falta el dato actual, o se mantiene una copia local por
            <b>eventos</b>, aceptando consistencia eventual.</li>
            <li>La integridad pasa a ser responsabilidad de <b>la aplicación</b>.</li>
          </ul>
          <p class="mini"><b>No digas "ninguna FK es válida":</b> las que quedan <b>dentro</b> del Servicio II
          (RESERVA → VUELO, TELEMETRIA → VUELO, INTENTO_COBRO → VUELO) <b>sí son correctas</b>. Si dos servicios se
          referencian con FK, es un <b>monolito distribuido</b>: el acople del monolito más la complejidad de la
          red.</p>
        </details>

        <h2>3) Tarifa corregida y comprobante que cambia (10 puntos)</h2>
        <div class="card">
          <p>El 10/12 un comercio envió un paquete y la app le informó que el kilómetro costaba <b>$500</b>. El 20/12
          el área comercial corrigió esa tarifa a <b>$650</b>, manteniendo su identificación. El 21/12 el comprobante
          del envío del 10/12 muestra el importe calculado a $650 por km. ¿Qué problema de modelado lo explica? ¿Qué
          datos agregaría y en qué entidad? ¿Desnormalización por consistencia o por performance? Justifique.</p>
        </div>
        <details class="qa">
          <summary>Solución — 3</summary>
          <h3>Qué problema lo explica</h3>
          <p><code>VUELO</code> guarda <b>una referencia</b> a la tarifa (<code>id_tarifa</code>) y no <b>el valor que
          se le aplicó al comercio</b>. El comprobante <b>recalcula</b> leyendo la tarifa por su id, y como la
          corrección mantuvo la misma identificación, la fila que lee hoy ya no dice lo que decía el 10/12. El dato
          histórico quedó <b>atado a un dato mutable</b>.</p>
          <p class="mini">Versionar la tarifa <b>no alcanza</b>: versionar sirve cuando cada cambio crea una fila
          nueva, pero el enunciado dice que se <b>corrige manteniendo la identificación</b>. Ese camino está cerrado
          por diseño, así que la única salida es guardar el valor del lado del vuelo.</p>
          <h3>Qué agregaría y en qué entidad</h3>
          ${APP.code(`ALTER TABLE vuelo ADD COLUMN precio_km_aplicado      DECIMAL(10,2) NOT NULL;
ALTER TABLE vuelo ADD COLUMN cargo_fijo_aplicado     DECIMAL(10,2) NOT NULL;
ALTER TABLE vuelo ADD COLUMN franja_aplicada         VARCHAR(20)   NOT NULL;
ALTER TABLE vuelo ADD COLUMN tipo_zona_aplicado      VARCHAR(20)   NOT NULL;
ALTER TABLE vuelo ADD COLUMN descuento_plan_aplicado DECIMAL(5,2)  NOT NULL;
-- km_recorridos e importe_total ya existen: con estas columnas el importe
-- se RECALCULA y VERIFICA sin leer TARIFA nunca mas.`, { lang: "sql", label: "Columnas a agregar en VUELO" })}
          <p class="mini"><b>La columna que casi nadie pone:</b> el Servicio III tiene "planes de suscripción
          <b>con descuento sobre la tarifa</b>". Ese descuento también cambia, así que el <b>porcentaje aplicado</b>
          hay que congelarlo igual. Si no, el comprobante se rompe por el otro lado.</p>
          <h3>¿Consistencia o performance? Por CONSISTENCIA</h3>
          <ul>
            <li>No se duplica para <b>evitar un join ni para acelerar</b>: se duplica para que el valor histórico <b>no
            cambie</b> cuando cambia la fuente.</li>
            <li>El enunciado lo pide textual: "<b>el importe cobrado debe poder auditarse tal como se le informó al
            comercio, incluso años después</b>".</li>
            <li>La diferencia operativa: una desnormalización por <b>performance</b> <b>debe</b> mantenerse
            sincronizada; esta es un <b>snapshot inmutable</b> que <b>jamás</b> se actualiza. Si alguien la
            "sincroniza", rompe lo que vino a resolver.</li>
          </ul>
        </details>

        <h1 class="sec">Punto 2 · Arquitectura Parte II (50 puntos)</h1>

        <h2>1) Tabla de métricas (8 puntos)</h2>
        <div class="card">
          <p>El Servicio de Envíos y Vuelos corre con varias instancias detrás de un balanceador. El 23/12 a las
          19:30 los comercios reclaman. Interprete la evolución de cada señal, diga si es un problema de demanda y
          cuál señal anticipó el problema.</p>
          <p class="mini"><b>Van a darte una de estas dos tablas.</b> Entrená las dos: son las dos que tomaron.</p>
        </div>
        <details class="qa">
          <summary>Solución — los dos casos posibles, y cómo distinguirlos</summary>
          <p><b>Mirá SIEMPRE la columna de tráfico primero.</b> Es la que decide si la causa es externa o interna, y
          de eso sale toda la respuesta.</p>
          <div class="table-wrap"><table class="data">
            <thead><tr><th></th><th>Caso A · el tráfico <b>cae</b></th><th>Caso B · el tráfico está <b>plano</b></th></tr></thead>
            <tbody>
              <tr><td>Latencia y errores</td><td><b>Mejoran</b> (y es mentira)</td><td><b>Empeoran</b></td></tr>
              <tr><td>Por qué pasa</td><td>Se mide sobre <b>casi ninguna</b> solicitud: sin cola, el p95 baja; sin pedidos, no hay 5xx</td><td>Misma carga, peor respuesta → la causa es <b>interna</b></td></tr>
              <tr><td>¿Problema de demanda?</td><td><b>No: no llega demanda</b></td><td><b>No: la demanda es la misma</b></td></tr>
              <tr><td>Dónde está la falla</td><td><b>Aguas arriba</b>: red, DNS, balanceador, certificado vencido, o <b>las bases sin conectividad</b></td><td><b>Adentro</b>: el servicio o su base de datos</td></tr>
              <tr><td>Señal que lo delata</td><td><b>Tráfico</b></td><td><b>Saturación</b>, que <b>anticipa</b></td></tr>
              <tr><td>Por qué no sonó la alarma</td><td>Los umbrales son <b>superiores</b> y todo baja. Hace falta alarma por <b>caída respecto de la línea base</b> + <b>pruebas sintéticas</b></td><td>Debería sonar si hay alarma de saturación; si no la hay, se entera el usuario primero</td></tr>
              <tr><td>Primera acción</td><td>Prueba sintética desde afuera y revisar el borde</td><td><b>Rollback</b> si hubo despliegue; después trazas y consultas lentas</td></tr>
            </tbody>
          </table></div>
          <p><b>El orden que hay que saber (caso B):</b> primero <b>satura</b> el recurso, después sube la
          <b>latencia</b>, al final aparecen los <b>errores</b> (los pedidos que superan el timeout). Por eso la
          <b>saturación es la señal predictiva</b>: es la única que avisa cuando todavía se puede hacer algo, y es
          donde conviene poner la alarma.</p>
          <p class="mini"><b>Lo específico de RenoRed, que suma:</b> si el tráfico cae <b>el 23/12</b>, que es un día
          de pico declarado, la hipótesis más fuerte no es que la gente dejó de pedir: es que <b>las bases perdieron
          conectividad</b> (tormenta de verano) y la telemetría y los eventos no están llegando. Ahí la respuesta
          correcta no es tocar el servicio: es verificar que los Controladores de Base estén <b>acumulando
          localmente</b> y que al volver la conexión descarguen la cola. Un buen monitoreo tendría una métrica de
          <b>bases sin sincronizar hace más de N minutos</b>.</p>
          <p class="mini"><b>Ojo con la respuesta fácil del caso B:</b> "agrandar el pool" o "agregar instancias"
          <b>no</b> es la respuesta. Más instancias abren más conexiones contra <b>la misma base</b> y la saturan
          antes.</p>
        </details>

        <h2>2) Integración con un externo intermitente (12 puntos)</h2>
        <div class="card">
          <p>Cada vuelo debe <b>reportarse a la Autoridad Aeronáutica</b> mediante su API REST, que no puede
          modificarse. El organismo es intermitente: responde con errores y a veces tarda más de 30 segundos; el
          servicio agotó sus hilos de atención y hubo <b>reportes duplicados</b>. El negocio aceptó que el reporte sea
          diferido. ¿Qué mecanismo propondría? Describa el flujo e indique cómo resuelve (i) la intermitencia, (ii) la
          falla de quien procesa en medio del procesamiento, (iii) los duplicados y (iv) los que nunca pueden
          procesarse.</p>
          <p class="mini">El mismo punto puede venir con la <b>pasarela de pagos</b> en vez del organismo. La
          respuesta es idéntica.</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.2</summary>
          <h3>Mecanismo</h3>
          <p><b>Mensajería asincrónica con un broker de colas</b> (RabbitMQ) más un <b>worker</b> separado, con
          <b>patrón Outbox</b>. La llamada al organismo sale del camino sincrónico: no hay motivo para que un dron
          espere a un tercero intermitente para despegar.</p>
          ${APP.uml(`flowchart LR
    CB["Controlador de Base<br/>cola local si no hay red"] -->|"HTTPS"| S["Servicio II<br/>Envios y Vuelos"]
    S -->|"1. guarda vuelo + outbox<br/>misma transaccion"| DB[("BD Servicio II")]
    S -->|"2. publica VueloFinalizado<br/>AMQP 5672"| B{{"«broker» RabbitMQ<br/>cola reportes"}}
    B -->|"3. consume"| W["Worker de reportes<br/>xN instancias"]
    W -->|"4. POST /vuelos  Idempotency-Key<br/>timeout 3s + backoff + circuit breaker"| AA["«externo»<br/>Autoridad Aeronautica"]
    W -->|"5. ACK recien tras exito"| B
    B -.->|"tras N fallos"| DLQ{{"DLQ reportes<br/>+ alerta"}}`, "Flujo del reporte diferido")}
          <ol>
            <li>Termina el vuelo. El servicio lo <b>guarda</b> y, en la <b>misma transacción</b>, escribe el reporte
            en una tabla <b>outbox</b>. O se confirman los dos o ninguno: imposible que quede un vuelo sin su
            reporte pendiente.</li>
            <li>Responde al instante. El dron queda libre.</li>
            <li>Un <b>job programado</b> (tipo cron) lee el outbox y publica en la cola. Si hay <b>varios destinos</b> (organismo y pasarela), va <b>una cola por cada uno</b>, para que cada uno se reintente por separado y un reintento no repita el que ya salió.</li>
            <li>El worker consume y llama a la API del organismo.</li>
            <li>Si sale bien, <b>da el ACK</b> y el broker borra el mensaje.</li>
          </ol>
          <h3>(i) La intermitencia al llamarlo</h3>
          <ul>
            <li><b>Timeout corto y explícito</b> (3 a 5 s, nunca los 30 que tarda). <b>Esto resuelve el agotamiento de
            hilos</b>: ningún hilo queda bloqueado medio minuto.</li>
            <li><b>Reintentos con espera creciente</b> (1, 2, 4, 8 s), para no rematar a un servicio en problemas.</li>
            <li><b>Circuit breaker</b>: tras muchos fallos seguidos se abre y deja de llamar un rato; después prueba
            con una sola llamada. Corta la <b>falla en cascada</b>.</li>
            <li>De fondo: aunque el organismo tarde 30 s, <b>eso ya no le pega a la operación</b>, porque la espera
            está en el worker.</li>
          </ul>
          <h3>(ii) Si el worker falla en medio</h3>
          <ul>
            <li><b>ACK manual y posterior</b>: se confirma <b>recién después</b> de que el organismo respondió.</li>
            <li>Si el worker muere antes del ACK, el broker <b>reentrega</b> el mensaje a otro. <b>Nada se pierde</b>,
            que es literalmente lo que exige el enunciado.</li>
            <li>Mensajes <b>persistentes</b> y cola <b>durable</b>, para sobrevivir a un reinicio del broker.</li>
          </ul>
          <h3>(iii) Los duplicados</h3>
          <ul>
            <li><b>Idempotencia</b>, obligatoria <b>por culpa de (ii)</b>: el broker garantiza <b>al menos una</b>
            entrega, no exactamente una.</li>
            <li><b>Clave de idempotencia</b> por reporte (<code>id_vuelo</code>) con restricción <b>UNIQUE</b>. Antes
            de llamar, el worker verifica; si ya se reportó, descarta y da el ACK.</li>
            <li>Y se <b>envía esa clave al organismo</b> en la cabecera <code>Idempotency-Key</code>, para que él
            mismo reconozca el reenvío. Doble protección.</li>
          </ul>
          <h3>(iv) Los que nunca pueden procesarse</h3>
          <ul>
            <li>Tras <b>N reintentos</b>, el mensaje va a la <b>DLQ</b> en vez de reintentarse para siempre.</li>
            <li>Así <b>no bloquea la cola</b> y el resto sigue saliendo.</li>
            <li><b>Alerta cuando la DLQ tiene mensajes</b>, con revisión manual y reproceso. Acá son <b>reportes
            obligatorios a un organismo estatal</b>: una DLQ sin mirar es un problema regulatorio, no técnico.</li>
            <li>Casos típicos: matrícula no registrada, habilitación vencida. No se arreglan reintentando.</li>
          </ul>
          <p class="mini"><b>Y lo propio de RenoRed:</b> el mismo patrón se aplica <b>un escalón antes</b>, entre el
          <b>Controlador de Base</b> y el central. Con cortes de horas, la base guarda los eventos en una <b>cola
          local</b> (store-and-forward) y los envía cuando vuelve la red, con la misma clave de idempotencia. Decir
          esto es lo que demuestra que leíste el contexto y no copiaste una respuesta genérica.</p>
        </details>

        <h2>3) Caché (12 puntos)</h2>
        <div class="card">
          <p>La app y la web muestran un mapa con las bases y la <b>disponibilidad de drones</b>. La ficha de cada
          base (datos, horarios, habilitaciones, tipos de dron y tarifas vigentes) y la cantidad de drones
          disponibles se consultan <b>decenas de miles de veces por minuto</b> en los picos del 23 y 24/12, casi
          siempre sobre las mismas bases, y la base del Servicio I supera el 80% de CPU. La ficha cambia pocas veces
          por semana, las tarifas una vez por mes (aunque pueden corregirse en cualquier momento) y la disponibilidad
          en segundos. La app también muestra <b>"Mis envíos"</b>, con datos del comercio y el código de seguimiento.
          ¿Qué cachearía y qué no, con qué expiración? ¿Dónde? ¿Cómo evita informar una tarifa desactualizada tras
          una corrección? ¿Cómo comprueba que funciona?</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.3</summary>
          <h3>a) Qué cachear y con qué expiración</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Dato</th><th>¿Se cachea?</th><th>Expiración</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><td><b>Ficha de la base</b> (datos, horarios, habilitaciones)</td><td><b>Sí</b></td><td><b>1 a 24 h</b></td><td>"Cambia pocas veces por semana": muchísima lectura, casi nada de escritura.</td></tr>
              <tr><td><b>Tarifas vigentes</b></td><td><b>Sí</b></td><td><b>5 a 15 min + invalidación</b></td><td>Cambian una vez por mes pero "pueden corregirse en cualquier momento": el TTL acota, la invalidación elimina.</td></tr>
              <tr><td><b>Drones disponibles por base</b></td><td><b>NO</b></td><td>—</td><td><b>Cambia en cuestión de segundos.</b> Refrescarla todo el tiempo es mucho procesamiento <b>sin ganancia real</b>, y con un TTL mayor el mapa mostraría como <b>disponible un dron ya en vuelo</b>. Se consulta siempre la <b>fuente de verdad</b>.</td></tr>
              <tr><td><b>Validación de una reserva o un vuelo</b></td><td><b>NO</b></td><td>—</td><td>Siempre contra la fuente de verdad.</td></tr>
              <tr><td><b>Lista de bases del mapa</b> (id, nombre, coordenadas)</td><td><b>Sí</b></td><td><b>Horas, en CDN</b></td><td>Prácticamente estática y la pide todo el mundo: se sirve desde el borde.</td></tr>
              <tr><td><b>"Mis envíos"</b> y el código de seguimiento</td><td><b>NO</b></td><td>—</td><td><b>Dato del comercio y distinto por usuario</b>: no se gana nada (no se repite) y se arriesga una fuga. Respuesta marcada como privada y sin almacenamiento.</td></tr>
              <tr><td><b>Telemetría en vivo</b></td><td><b>NO</b></td><td>—</td><td>Cambia cada 5 s y es dato operativo de seguridad: una posición vieja es peor que ninguna.</td></tr>
            </tbody>
          </table></div>
          <p><b>El cálculo que conviene escribir:</b> si el 85% de las consultas va a las 100 bases más pedidas y se
          cachean 1 hora, esas bases generan <b>100 consultas por hora</b> contra la base en vez de decenas de miles
          por minuto. Ahí cae el 80% de CPU. Esa es la justificación, no "mejora la performance".</p>
          <h3>b) Dónde, y la tarifa desactualizada</h3>
          <ul>
            <li><b>Caché compartida en memoria (Redis)</b> como componente aparte. Clave: los servicios corren en
            <b>varias instancias</b>; una caché local por instancia tendría <b>N copias distintas</b> y la
            invalidación sería imposible de garantizar.</li>
            <li><b>CDN</b> para lo público y estático: mapa, imágenes, código de la app. <b>Nada personalizado</b> en
            CDN.</li>
          </ul>
          <p><b>Para la tarifa: invalidación activa en la escritura</b>, no esperar al vencimiento. Al corregir, el
          Servicio I <b>en la misma operación</b> purga <code>tarifas:base:45</code> y <code>ficha:base:45</code> (y
          las de la general si se tocó esa); la próxima consulta da fallo, va a la base y repuebla
          (<i>cache-aside</i>). Equivalente: <b>versionar la clave</b>. Si quien corrige es otro servicio, viaja un
          <b>evento</b> <code>TarifaCorregida</code>. El TTL corto <b>acota</b> el problema; la invalidación lo
          <b>elimina</b>: se usan los dos.</p>
          <h3>c) Cómo comprobarlo, y los riesgos</h3>
          <ul>
            <li><b>Tasa de aciertos</b> (<i>hit ratio</i>) &gt; 90% · <b>CPU de la base</b> bajando del 80% ·
            <b>consultas/min</b> contra la base cayendo órdenes de magnitud · <b>latencia p95</b> de la ficha. Medir
            <b>antes y después</b> en el mismo horario pico.</li>
            <li><b>Riesgos:</b> datos obsoletos (TTL por tipo + invalidación) · <b>estampida</b> al vencer una clave
            muy pedida, justo en el pico del 24/12 (que <b>una sola</b> solicitud repueble, y TTL con variación
            aleatoria) · la caché como nuevo punto único de falla (Redis replicado y que la app <b>degrade</b> contra
            la base si no responde) · fuga de datos si se cachea lo privado.</li>
          </ul>
        </details>

        <h2>4) Arquitectura del lanzamiento (18 puntos)</h2>
        <div class="card">
          <p>Primer lanzamiento con un equipo chico y pocos meses. En la temporada el Servicio II recibe <b>hasta 15
          veces</b> su carga habitual, el Servicio I cambia poco y el Servicio III maneja datos personales y medios de
          pago y podría reutilizarse. Se accede desde web y app móvil (comercios), app móvil (destinatarios para
          seguimiento) y el <b>Controlador de Base</b> en campo. <b>a)</b> ¿Monolito modular o microservicios?
          Justifique con al menos tres atributos de calidad (defínalos). <b>b)</b> Diagrama de Componentes y
          Despliegue. <b>c)</b> ¿Qué tipo de cliente para el Controlador de Base, considerando que debe autorizar
          aterrizajes <b>sin conexión</b>? / o bien: ¿cómo manejaría las sesiones y qué llevaría el token?</p>
        </div>
        <details class="qa">
          <summary>Solución — 4a · Monolito modular</summary>
          <p><b>Monolito modular</b>, con tres módulos que respetan los límites ya definidos y <b>un esquema de base
          separado por módulo</b>.</p>
          <ul>
            <li><b>Mantenibilidad</b> — <i>facilidad para entender, modificar y corregir el sistema con el equipo
            disponible</i>. Con un equipo chico, microservicios imponen despliegues independientes, trazas
            distribuidas, consistencia eventual y Sagas: infraestructura que se come el plazo.</li>
            <li><b>Escalabilidad</b> — <i>capacidad de sostener más carga agregando recursos</i>. El <b>x15</b> de
            temporada <b>no obliga a separar</b>: se cubre escalando el monolito <b>horizontalmente</b> con
            autoescalado, más caché para el Servicio I y cola para la telemetría y los reportes. Y como son <b>tres
            semanas al año</b>, la nube con <b>pago por uso</b> es el argumento decisivo: comprar hardware para el
            pico sería pagarlo los otros once meses sin usarlo.</li>
            <li><b>Modificabilidad</b> — <i>costo de cambiar el sistema sin romper lo demás</i>. Los módulos con
            límites por dominio permiten <b>extraer el Servicio III</b> más adelante — maneja datos personales y
            medios de pago y "podría reutilizarse" — sin reescribir.</li>
          </ul>
          <p class="mini"><b>El matiz propio de RenoRed:</b> hay <b>una parte que sí conviene separar desde el día
          uno</b>, y decirlo suma mucho: la <b>ingesta de telemetría</b>. Son 12 lecturas por minuto por dron, de
          estructura simple, que no comparten nada con el resto y tienen un perfil de carga completamente distinto.
          Separarla como un componente de ingesta con su propia base de series de tiempo <b>no es hacer
          microservicios</b>: es evitar que el volumen de telemetría tire abajo la operación transaccional.</p>
          <div class="callout key">
            <div class="callout-title">El trade-off, que es lo que cierra el punto</div>
            <p>"Elijo monolito modular priorizando <b>mantenibilidad</b> y <b>eficiencia de desempeño</b>, <b>resignando
            escalado granular</b>: en temporada escalo todo aunque solo el Servicio II lo necesite. Lo acepto porque
            operar microservicios con este equipo cuesta más, y dejo los límites marcados. La excepción es la
            <b>ingesta de telemetría</b>, que separo desde el inicio por tener un perfil de carga incompatible con el
            resto."</p>
          </div>
        </details>
        <details class="qa">
          <summary>Solución — 4b · Diagrama de componentes y despliegue</summary>
          ${APP.uml(`flowchart TB
    subgraph CAMPO["Bases operativas — conectividad intermitente"]
      CB["«nodo» Controlador de Base<br/>«cliente pesado» autonomo<br/>BD local + cola de sincronizacion"]
      DR["«dispositivo» Dron<br/>telemetria cada 5s por radio"]
    end
    subgraph CLI["Clientes"]
      WC["Sitio web comercios<br/>«liviano desacoplado»"]
      AC["App movil comercios<br/>«hibrida»"]
      AD["App seguimiento<br/>destinatarios"]
      PO["Panel operadores<br/>«pesado / SPA»"]
    end
    CDN["«CDN»<br/>mapa, estaticos"]
    LB["«balanceador»<br/>HTTPS 443, health checks"]
    GW["«API Gateway»<br/>valida JWT, rate limit"]
    subgraph APP["Nodo de aplicacion — N instancias, autoescalado x15"]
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
    CB -->|"HTTPS + reenvio diferido<br/>store and forward"| LB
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
    WK -->|"timeout, reintentos,<br/>circuit breaker, Idempotency-Key"| AA
    WK --> PG
    BR -.->|"tras N fallos"| DLQ{{"DLQ + alerta"}}`, "Componentes y despliegue — RenoRed")}
          <p><b>Lo que no puede faltar, y por qué:</b></p>
          <ul>
            <li><b>El Controlador de Base como nodo propio en campo</b>, con <b>base local</b> y <b>cola de
            sincronización</b>. Es lo más específico de este enunciado: si no está, no leíste el contexto.</li>
            <li><b>El dron conectado por radio al controlador</b>, no al central. La telemetría va dron → base →
            central, como dice el enunciado.</li>
            <li><b>Ingesta de telemetría separada</b> y <b>base de series de tiempo</b>, por volumen.</li>
            <li><b>Broker + worker + DLQ</b> para reportes y cobros.</li>
            <li><b>Autoescalado x15</b> escrito en el nodo de aplicación.</li>
            <li><b>Tres bases, una por módulo</b>, sin FK entre ellas. Réplica de lectura para indicadores. La del
            Servicio III cifrada en reposo.</li>
            <li><b>Todos los conectores rotulados</b> con protocolo y puerto.</li>
          </ul>
        </details>
        <details class="qa">
          <summary>Solución — 4c · El Controlador de Base (y la variante del token)</summary>
          <h3>Tipo de cliente: PESADO, y es la única respuesta posible</h3>
          <p>El enunciado lo decide solo: "los drones en vuelo <b>deben poder aterrizar en su base aun sin conexión
          con el sistema central</b>". Un cliente liviano <b>no puede</b> cumplir eso, porque sin red no tiene a quién
          preguntarle. La autorización de despegue y aterrizaje es una <b>decisión crítica de seguridad</b> que tiene
          que tomarse <b>localmente</b>.</p>
          <ul>
            <li><b>Disponibilidad</b> — <i>proporción del tiempo en que el sistema puede usarse</i>. Con <b>base de
            datos local</b> y lógica de autorización en el controlador, la base sigue operando durante cortes de
            horas. Sin esto, una tormenta deja drones en el aire sin poder aterrizar: no es una molestia, es un
            riesgo.</li>
            <li><b>Tolerancia a fallos</b> — <i>capacidad de seguir funcionando ante la falla de un componente</i>. El
            controlador <b>degrada</b>: sin central, autoriza con las reglas y los datos que tiene cacheados
            localmente (habilitaciones de la base, drones asignados, estados) y <b>encola</b> todo lo que hay que
            informar.</li>
            <li><b>Performance</b> — <i>tiempo de respuesta</i>. Una autorización de aterrizaje no puede esperar un
            viaje de ida y vuelta por una red intermitente: se resuelve en milisegundos, local.</li>
          </ul>
          <p><b>Cómo sincroniza:</b> cada evento (despegue, aterrizaje, entrega, telemetría) se guarda local con una
          <b>clave única</b> y se encola. Al recuperar la conexión se reenvía <b>en orden</b>, y el central lo procesa
          de forma <b>idempotente</b> (misma clave, mismo resultado), así un reenvío no duplica entregas ni cobros.
          Los <b>conflictos</b> se resuelven con una regla explícita: para el estado del dron <b>gana el controlador
          de la base</b>, porque es la fuente de verdad de lo que pasa físicamente en el campo.</p>
          <p class="mini"><b>Trade-off:</b> hay lógica y datos <b>duplicados</b> en cada base, que hay que actualizar
          y mantener versionada en decenas de equipos en campo (se mitiga con actualización remota y versión del
          firmware registrada), y hay <b>datos sensibles en un equipo físico</b> expuesto (se mitiga cifrando el disco
          y guardando solo lo necesario). Se acepta porque la alternativa es no poder aterrizar.</p>

          <h3>Variante: si en cambio preguntan por las sesiones y el token</h3>
          <p><b>JWT firmado</b>, porque con varias instancias detrás de un balanceador la sesión en memoria obliga a
          <b>sticky sessions</b>, que no sobreviven la caída de una instancia — justo lo que no querés con el x15.</p>
          <p><b>Qué lleva:</b> <code>sub</code> (id de usuario) · <code>roles</code> (COMERCIO, OPERADOR, CONTROLADOR)
          · <code>id_base</code> o <code>id_comercio</code> como <b>alcance</b>, para que cada uno vea solo lo suyo ·
          <code>exp</code> corto (5-15 min) · <code>iat</code>, <code>iss</code>, <code>aud</code>, <code>jti</code>.
          <b>Nunca</b> datos sensibles: está <b>firmado, no cifrado</b>, y cualquiera lo lee.</p>
          <p><b>Cómo lo validan sin consultar al servicio de usuarios:</b> <b>firma asimétrica</b>. El Servicio III
          firma con su <b>clave privada</b> y publica la <b>clave pública</b>; cada servicio la descarga <b>al
          arrancar</b> y verifica la firma <b>localmente</b> en cada pedido, más <code>exp</code>, <code>iss</code> y
          <code>aud</code>. Cero llamadas de red. Con firma simétrica (clave compartida) también anda, pero cualquier
          servicio comprometido <b>podría emitir</b> tokens, no solo validarlos.</p>
          <p class="mini"><b>El costo:</b> un JWT <b>no se puede revocar</b>. Se mitiga con vencimiento corto más
          <b>refresh token</b> guardado del lado del servidor y por lo tanto revocable. Y para el Controlador de Base
          hay un matiz: como puede estar horas sin conexión, necesita un token de <b>vida más larga</b> o
          credenciales de dispositivo, aceptando explícitamente ese riesgo mayor.</p>
        </details>

        <h1 class="sec">Punto 3 · Modelo de Dominio</h1>
        <p class="mini">Según el recuperatorio, este pilar puede no tocarte, pero va completo porque varias decisiones
        acá se defienden con lo mismo que se usa en datos y arquitectura.</p>

        <h2>Diagrama de clases</h2>
        <div class="card">
          <p>Modele el dominio de la operación de vuelo: autorización de despegue y aterrizaje, cálculo del importe
          y reporte al organismo. Aplique y <b>justifique</b> los patrones que correspondan.</p>
        </div>
        <details class="qa">
          <summary>Solución — clases y patrones</summary>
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
              <tr><td><b>State</b></td><td><code>EstadoVuelo</code></td><td>El vuelo <b>cambia de comportamiento</b> según su estado: planificado puede despegar, en vuelo solo puede aterrizar o abortar, entregado no puede nada. Sin State, esto es un <code>switch</code> gigante repetido en cada método. Lo mismo vale para el estado del <b>dron</b>.</td></tr>
              <tr><td><b>Strategy</b></td><td><code>CalculoTarifa</code></td><td>El precio se calcula <b>distinto</b> según tipo de zona y franja horaria. Agregar una franja nueva es <b>agregar una clase</b>, no modificar el cálculo: eso es <b>abierto/cerrado</b>.</td></tr>
              <tr><td><b>Decorator</b></td><td><code>Descuento</code> / <code>RecargoPorClima</code></td><td>Los ajustes sobre el importe se <b>combinan</b>: descuento por plan más recargo por clima más lo que venga. Con herencia harías una clase por combinación; con Decorator los envolvés en cadena.</td></tr>
              <tr><td><b>Adapter</b></td><td><code>AdapterAutoridadAeronautica</code></td><td><b>El patrón estrella de este enunciado.</b> La API del organismo "no puede modificarse" y habla su propio formato. El Adapter traduce entre tu dominio y el de ellos, y el resto del sistema depende de la <b>interfaz</b> <code>ReporteOrganismo</code>, no del organismo. Si mañana cambia la API, tocás una clase.</td></tr>
              <tr><td><b>Command</b></td><td>Órdenes al dron</td><td>Despegar, aterrizar y abortar como objetos permite <b>encolarlas</b> — que es exactamente lo que necesita el Controlador de Base cuando no hay conexión — y además registrarlas para auditoría.</td></tr>
              <tr><td><b>Observer</b></td><td>Telemetría</td><td>Cada lectura dispara varios interesados (tablero, alertas, estadísticas) que <b>no se conocen entre sí</b>. Agregar un consumidor nuevo no toca al emisor.</td></tr>
              <tr><td><b>Template Method</b></td><td>Proceso de autorización</td><td>Los pasos son siempre los mismos (verificar habilitación, batería, clima, espacio aéreo) pero alguno varía según el tipo de zona. El esqueleto queda fijo y se redefine el paso que cambia.</td></tr>
            </tbody>
          </table></div>
          <p class="mini"><b>Qué NO poner:</b> <b>Singleton</b> salvo que lo pidan — se descuenta más de lo que suma,
          porque esconde dependencias y complica las pruebas. Y <b>Composite</b> solo si hay una jerarquía
          todo-parte real (acá no la hay: base → dron → batería es composición simple, no recursiva).</p>

          <h3>SOLID aplicado a este dominio</h3>
          <ul>
            <li><b>SRP:</b> <code>Vuelo</code> no calcula tarifas ni habla con el organismo. Delega. Una clase, una razón para cambiar.</li>
            <li><b>OCP:</b> una franja horaria nueva o un descuento nuevo se agregan con una clase, <b>sin tocar</b> el código existente. Eso lo habilitan Strategy y Decorator.</li>
            <li><b>LSP:</b> cualquier <code>EstadoVuelo</code> se puede usar donde se espera uno; ninguno rompe el contrato lanzando excepciones inesperadas.</li>
            <li><b>ISP:</b> <code>ReporteOrganismo</code> expone solo <code>reportar()</code>, no la API entera del organismo.</li>
            <li><b>DIP:</b> <code>Vuelo</code> depende de la <b>interfaz</b> <code>ReporteOrganismo</code>, no de <code>AdapterAutoridadAeronautica</code>. Por eso se puede probar sin el organismo real.</li>
          </ul>
          <p class="mini"><b>Entidad vs. value object:</b> <code>Vuelo</code> y <code>Dron</code> son <b>entidades</b>
          (tienen identidad: dos vuelos con los mismos datos son vuelos distintos). <code>Importe</code>,
          <code>Coordenada</code> y <code>Direccion</code> son <b>value objects</b>: se comparan por valor, son
          inmutables y no llevan id. Por eso en el DER la dirección va <b>embebida</b> y no como tabla.</p>
        </details>

        <h1 class="sec">Punto 4 · Arquitectura Parte I</h1>
        <p class="mini">Este pilar también puede no tocarte según el recuperatorio, pero la ingesta de telemetría y el
        diseño de la API son los dos puntos que más se repiten, y se apoyan en lo mismo que ya viste antes.</p>

        <h2>a) Capas y responsabilidades</h2>
        <details class="qa">
          <summary>Solución — la división en capas</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Capa</th><th>Qué va</th><th>Qué NO va</th></tr></thead>
            <tbody>
              <tr><td><b>Presentación</b></td><td>Web, app móvil, panel, y la interfaz del Controlador de Base</td><td>Reglas de negocio. Validar en el cliente es por comodidad; <b>se revalida en el servidor</b></td></tr>
              <tr><td><b>Servicios / API</b></td><td>Endpoints REST, autenticación, validación de entrada, traducción a objetos del dominio</td><td>Cálculos de tarifa ni decisiones de autorización</td></tr>
              <tr><td><b>Dominio</b></td><td><code>Vuelo</code>, <code>Dron</code>, estados, estrategias de tarifa. <b>El corazón</b></td><td>SQL, HTTP, nombres de tablas. No sabe que existe una base</td></tr>
              <tr><td><b>Persistencia</b></td><td>Repositorios y DAO, el ORM, las consultas</td><td>Reglas de negocio metidas en un <code>SELECT</code></td></tr>
              <tr><td><b>Integración</b></td><td>Adapters a la Autoridad Aeronáutica y a la pasarela de pagos</td><td>Que el dominio conozca el formato del tercero</td></tr>
            </tbody>
          </table></div>
          <p><b>La regla:</b> las dependencias apuntan <b>hacia adentro</b>. El dominio no conoce a nadie; la
          persistencia y la integración <b>implementan interfaces que define el dominio</b>. Eso es <b>inversión de
          dependencias</b>, y es lo que permite cambiar de motor o de organismo tocando una sola capa.</p>
        </details>

        <h2>b) La API REST del Servicio I</h2>
        <details class="qa">
          <summary>Solución — endpoints</summary>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Método</th><th>Ruta</th><th>Qué hace</th><th>Respuesta</th></tr></thead>
            <tbody>
              <tr><td>GET</td><td><code>/bases?zona=rural&amp;lat=&amp;lng=&amp;radio=</code></td><td>Lista bases, filtrada y paginada</td><td>200</td></tr>
              <tr><td>GET</td><td><code>/bases/{id}</code></td><td>Ficha completa</td><td>200 · 404 si no existe</td></tr>
              <tr><td>GET</td><td><code>/bases/{id}/drones?estado=disponible</code></td><td>Drones de la base</td><td>200</td></tr>
              <tr><td>POST</td><td><code>/bases</code></td><td>Alta de base</td><td><b>201</b> + <code>Location</code></td></tr>
              <tr><td>PUT</td><td><code>/drones/{id}</code></td><td>Reemplaza el dron completo</td><td>200 · 404</td></tr>
              <tr><td>PATCH</td><td><code>/drones/{id}/estado</code></td><td>Cambia solo el estado</td><td>200 · <b>409</b> si la transición es inválida</td></tr>
              <tr><td>DELETE</td><td><code>/bases/{id}</code></td><td>Baja lógica</td><td>204</td></tr>
            </tbody>
          </table></div>
          <p><b>Las reglas que se corrigen:</b></p>
          <ul>
            <li><b>Sustantivos en plural, nunca verbos:</b> <code>/bases</code> sí, <code>/crearBase</code> no. El
            verbo lo pone el <b>método HTTP</b>.</li>
            <li><b>Jerarquía por la ruta</b> cuando el recurso es hijo: <code>/bases/5/drones</code>.</li>
            <li><b>Filtros por query string</b>, no por ruta.</li>
            <li><b>Los códigos correctos:</b> <b>200</b> ok · <b>201</b> creado, con <code>Location</code> ·
            <b>204</b> hecho y sin contenido · <b>400</b> pedido mal formado · <b>401</b> no sé quién sos ·
            <b>403</b> sé quién sos y no podés · <b>404</b> no existe · <b>409</b> conflicto de estado ·
            <b>429</b> demasiados pedidos · <b>500</b> se rompió el servidor.</li>
            <li><b>Idempotencia por método:</b> GET, PUT y DELETE son idempotentes (repetirlos da el mismo
            resultado); <b>POST no lo es</b>, y por eso lleva <code>Idempotency-Key</code> cuando crea algo que no se
            puede duplicar — como un vuelo reenviado por el Controlador de Base tras un corte.</li>
            <li><b>Paginar</b> todo lo que pueda crecer. La telemetría <b>siempre</b> paginada y acotada por rango de
            fechas.</li>
          </ul>
        </details>

        <h2>c) La ingesta de telemetría</h2>
        <div class="card">
          <p>Cada dron reporta cada 5 segundos. Diseñe la ingesta y justifique si es sincrónica o asincrónica.</p>
        </div>
        <details class="qa">
          <summary>Solución — el cálculo primero, la decisión después</summary>
          <p><b>Empezá por el número</b>, porque es lo que justifica todo lo demás:</p>
          <ul>
            <li>1 dron = <b>12 lecturas por minuto</b> (una cada 5 s).</li>
            <li>500 drones en vuelo = <b>6.000 por minuto</b> = <b>100 por segundo</b> = <b>8,6 millones por
            día</b>.</li>
            <li>En temporada, con el x15, el pico se va a <b>decenas de miles por minuto</b>.</li>
          </ul>
          <p><b>Asincrónica, sin ninguna duda.</b> Tres razones:</p>
          <ol>
            <li><b>Nadie espera la respuesta.</b> El dron no necesita que el central le confirme para seguir volando:
            la condición de "no perder nada" la cumple la cola, no la respuesta inmediata.</li>
            <li><b>Amortigua el pico.</b> La cola absorbe la ráfaga y los consumidores procesan al ritmo que puedan.
            Sin cola, un pico tira abajo la base.</li>
            <li><b>Desacopla.</b> Si el almacenamiento se cae, los mensajes <b>esperan</b> en lugar de perderse.</li>
          </ol>
          <p><b>El camino completo:</b> dron → <b>radio</b> → Controlador de Base (que <b>agrupa</b> las lecturas y
          las manda por lote, no de a una, y las <b>encola localmente</b> si no hay red) → componente de
          <b>ingesta</b> → <b>cola</b> → consumidores → <b>base de series de tiempo</b>.</p>
          <p class="mini"><b>Las cuatro decisiones que hay que nombrar:</b> (1) <b>agrupar por lote</b> en la base,
          porque 12 pedidos HTTP por minuto por dron es un desperdicio de red — mandá 1 cada minuto con 12 lecturas;
          (2) <b>base de series de tiempo o columnar</b>, no relacional: son millones de registros de estructura
          simple que solo se consultan por rango; (3) <b>retención</b>: detalle 30 días y después agregados por
          minuto o por hora, porque guardar todo para siempre es impagable; (4) <b>la telemetría no se cachea</b>
          — una posición vieja es peor que ninguna.</p>
          <p class="mini"><b>Y la excepción que te pueden preguntar:</b> la <b>autorización de aterrizaje sí es
          sincrónica</b>, pero <b>local</b>, contra el Controlador de Base. Es una decisión de seguridad que necesita
          respuesta inmediata y no puede depender de la red. Distinguir "esto va asincrónico, esto no" es lo que se
          evalúa.</p>
        </details>

        <h2>d) Diagrama de secuencia: un vuelo completo</h2>
        <details class="qa">
          <summary>Solución — secuencia</summary>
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
          <p class="mini"><b>Lo que tiene que estar y casi nadie pone:</b> la nota de que la autorización es
          <b>local</b> · el bucle de telemetría · la rama de "sin red, encola y reenvía" · que el reporte al organismo
          sale por el <b>broker</b> y no sincrónico desde la API.</p>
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
