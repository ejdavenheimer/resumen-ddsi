/* ============================================================
   P2 · PARCIAL REAL 2026 — MARTES (VoltaRed), resuelto completo
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-parcial-2026-martes",
    title: "⭐ Parcial 2026 · Martes (VoltaRed)",
    tag: "⭐",
    group: "Exámenes reales resueltos (P2)",
    resumen: "El parcial del turno martes resuelto: mismo esqueleto, dos puntos distintos",
    keywords: ["parcial 2026", "martes", "voltared", "estacion de carga", "cargador", "conector", "kwh", "der", "3fn", "sesion carga", "desnormalizacion", "saturacion", "pool de conexiones", "rollback", "jwt", "claims", "clave publica", "stateless"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">El otro parcial de verdad</div>
          <h1>Segundo parcial 2026 · Martes — VoltaRed, resuelto</h1>
          <p class="lead">El parcial del turno martes. Es <b>el mismo examen</b> que el de miércoles con otro
          contexto: red de estaciones de carga eléctrica en vez de lockers. Siete puntos, misma estructura, mismo
          puntaje. <b>Dos puntos son genuinamente distintos</b> y están marcados.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Para imprimir</div>
          <button class="btn js-print" type="button">Imprimir el parcial resuelto (A4)</button>
        </div>

        <div class="callout warn no-print-modelo">
          <div class="callout-title">Lo más importante de esta página</div>
          <p>Los dos parciales de 2026 son <b>la misma plantilla</b>. Eso significa que la cátedra tiene un molde y lo
          rellena con otro dominio. Si reconocés el molde, sabés qué te van a preguntar <b>antes</b> de leer el
          enunciado. Comparalo con el de miércoles: punto por punto, cambia el sustantivo y poco más.</p>
          <button class="btn" data-go="p2-parcial-2026" type="button">Ver el de miércoles (PaqueRed)</button>
        </div>

        <h2>El molde, punto por punto</h2>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Pto</th><th>Qué pide</th><th>Miércoles · PaqueRed</th><th>Martes · VoltaRed</th><th></th></tr></thead>
          <tbody>
            <tr><td><b>1.1</b></td><td>DER del Servicio I (30 pts)</td><td>Punto de retiro → módulo → casillero</td><td>Estación → cargador → conector</td><td>igual</td></tr>
            <tr><td><b>1.2a</b></td><td>¿3FN? (5 pts)</td><td>DEPOSITO</td><td>SESION_CARGA</td><td>igual</td></tr>
            <tr><td><b>1.2b</b></td><td>¿FK entre servicios? (5 pts)</td><td>CASILLERO, TARIFA, DESTINATARIO</td><td>CONECTOR, TARIFA, USUARIO</td><td>igual</td></tr>
            <tr><td><b>1.3</b></td><td>Tarifa corregida (10 pts)</td><td>$400 → $480 la hora</td><td>$300 → $360 el kWh</td><td>igual</td></tr>
            <tr><td><b>2.1</b></td><td>Tabla de métricas (8 pts)</td><td>Tráfico <b>cae</b> 98%</td><td>Tráfico <b>plano</b>, satura la BD</td><td><b>distinto</b></td></tr>
            <tr><td><b>2.2</b></td><td>Integración con externo (12 pts)</td><td>Proveedor de avisos</td><td>Pasarela de pagos</td><td>igual</td></tr>
            <tr><td><b>2.3</b></td><td>Caché (12 pts)</td><td>25.000/min, 800 puntos</td><td>40.000/min, 1.200 estaciones</td><td>igual</td></tr>
            <tr><td><b>2.4a/b</b></td><td>Arquitectura y diagrama (12 pts)</td><td>5 devs, 5 meses, x6</td><td>6 devs, 4 meses, x8</td><td>igual</td></tr>
            <tr><td><b>2.4c</b></td><td>(6 pts)</td><td>Tipo de cliente y app móvil</td><td><b>Sesiones y contenido del token</b></td><td><b>distinto</b></td></tr>
          </tbody>
        </table></div>

        <h1 class="sec">Punto 1 · Modelado de datos (50 puntos)</h1>

        <h2>1) Modelo de datos del Servicio I (30 puntos)</h2>
        <div class="card">
          <p>Cada <b>estación</b> (nombre, dirección, coordenadas, zona horaria) tiene <b>horarios de atención por día
          con una o más franjas</b> y <b>servicios complementarios de un catálogo</b> (baños, wifi, cafetería). Posee
          <b>cargadores</b> (N° de serie único, <b>potencia máxima</b>, <b>tipo de corriente</b> alterna o continua,
          estado operativo, <b>historial de mantenimientos</b>). Cada cargador tiene uno o más <b>conectores</b>, de
          un <b>tipo de catálogo</b> (Tipo 2, CCS2, CHAdeMO) y <b>con su propia potencia</b>. La disponibilidad se
          gestiona <b>por conector</b> y debe conocerse <b>el estado a lo largo del tiempo</b>. Las <b>tarifas</b>
          definen precio por kWh y cargo fijo según <b>tipo de corriente</b> y <b>franja horaria</b> (valle, resto,
          pico), con <b>vigencia desde-hasta</b>; hay una general de la red y cada estación puede tener propias, que
          prevalecen.</p>
        </div>
        <details class="qa">
          <summary>Solución — DER del Servicio I</summary>
          ${APP.uml(`erDiagram
    ESTACION ||--|{ HORARIO_ATENCION : "tiene (1,N)"
    ESTACION ||--o{ ESTACION_SERVICIO : ofrece
    SERVICIO_COMPLEMENTARIO ||--o{ ESTACION_SERVICIO : "se ofrece en"
    ESTACION ||--|{ CARGADOR : "posee (1,N)"
    TIPO_CORRIENTE ||--o{ CARGADOR : clasifica
    CARGADOR ||--o{ MANTENIMIENTO : recibe
    CARGADOR ||--|{ CONECTOR : "tiene (1,N)"
    TIPO_CONECTOR ||--o{ CONECTOR : clasifica
    CONECTOR ||--|{ ESTADO_CONECTOR : "historiza (1,N)"
    ESTACION ||--o{ TARIFA : "define propia (0,N)"
    TIPO_CORRIENTE ||--o{ TARIFA : "se tarifa por"
    FRANJA_HORARIA ||--o{ TARIFA : aplica
    ESTACION {
      int id_estacion PK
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
    HORARIO_ATENCION {
      int id_horario PK
      int id_estacion FK "NOT NULL"
      int dia_semana "CHECK (1..7) NOT NULL"
      time hora_desde "NOT NULL"
      time hora_hasta "NOT NULL"
    }
    SERVICIO_COMPLEMENTARIO {
      int id_servicio PK
      string nombre "UNIQUE NOT NULL - BANOS, WIFI, CAFETERIA"
    }
    ESTACION_SERVICIO {
      int id_estacion PK "y FK"
      int id_servicio PK "y FK"
    }
    TIPO_CORRIENTE {
      int id_tipo_corriente PK
      string codigo "UNIQUE NOT NULL - AC alterna, DC continua"
      string descripcion
    }
    CARGADOR {
      int id_cargador PK
      string nro_serie "UNIQUE NOT NULL - clave natural"
      int id_estacion FK "NOT NULL"
      int id_tipo_corriente FK "NOT NULL"
      decimal potencia_maxima_kw "NOT NULL"
      string estado_operativo "CHECK (OPERATIVO, EN_REPARACION, BAJA)"
      date fecha_instalacion
    }
    MANTENIMIENTO {
      int id_mantenimiento PK
      int id_cargador FK "NOT NULL"
      datetime fecha "NOT NULL"
      string tipo "CHECK (PREVENTIVO, CORRECTIVO) NOT NULL"
      string tecnico "NOT NULL - ver supuesto 2"
      string descripcion
    }
    TIPO_CONECTOR {
      int id_tipo_conector PK
      string codigo "UNIQUE NOT NULL - TIPO2, CCS2, CHADEMO"
      string descripcion
    }
    CONECTOR {
      int id_conector PK
      int id_cargador FK "NOT NULL"
      int nro_conector "NOT NULL - UNIQUE con id_cargador"
      int id_tipo_conector FK "NOT NULL"
      decimal potencia_kw "NOT NULL - propia del conector"
      string disponibilidad_actual "CHECK (LIBRE, OCUPADO, RESERVADO, FUERA_SERVICIO)"
    }
    ESTADO_CONECTOR {
      int id_estado PK
      int id_conector FK "NOT NULL"
      string disponibilidad "CHECK (LIBRE, OCUPADO, RESERVADO, FUERA_SERVICIO) NOT NULL"
      datetime desde "NOT NULL"
      datetime hasta "NULL si es el estado vigente"
      string motivo
    }
    FRANJA_HORARIA {
      int id_franja PK
      string nombre "UNIQUE NOT NULL - VALLE, RESTO, PICO"
      time hora_desde
      time hora_hasta
    }
    TARIFA {
      int id_tarifa PK
      int id_estacion FK "NULL - si es NULL es la tarifa GENERAL de la red"
      int id_tipo_corriente FK "NOT NULL"
      int id_franja FK "NOT NULL"
      decimal precio_kwh "NOT NULL"
      decimal cargo_fijo "NOT NULL"
      date vigente_desde "NOT NULL"
      date vigente_hasta "NULL - vigencia abierta"
    }`, "Servicio I — Estaciones y Cargadores")}

          <div class="callout warn">
            <div class="callout-title">Las dos trampas propias de este enunciado</div>
            <ol>
              <li><b>La tarifa depende del TIPO DE CORRIENTE, no del tipo de conector.</b> Leelo dos veces: "según el
              tipo de corriente y la franja horaria". El tipo de corriente es un atributo del <b>cargador</b>, no del
              conector. Si enganchás TARIFA con TIPO_CONECTOR por analogía con otros ejercicios, el modelo queda mal.
              Por eso conviene hacer <b>TIPO_CORRIENTE una entidad catálogo</b>: la necesitás para la FK de TARIFA.</li>
              <li><b>El conector tiene POTENCIA PROPIA</b>, además de su tipo: "de un tipo definido en un catálogo
              <b>y con su propia potencia</b>". Es decir que <code>potencia_kw</code> va en <b>CONECTOR</b> y no en
              TIPO_CONECTOR — dos conectores CCS2 del mismo cargador pueden dar potencias distintas. Y el cargador
              tiene su <b>potencia máxima</b>, que es otra cosa: el tope del equipo.</li>
            </ol>
          </div>

          <h3>Supuestos</h3>
          <ul>
            <li>Las franjas (valle, resto, pico) son un catálogo fijo y no se superponen entre sí.</li>
            <li>El técnico del mantenimiento se guarda en el Servicio I; si fuera personal de la empresa sería del Servicio III y no se referencia con FK entre bases.</li>
            <li>No puede haber dos tarifas vigentes a la vez para la misma estación, tipo de corriente y franja.</li>
            <li>Los horarios de atención se repiten todas las semanas; los feriados no se modelan.</li>
          </ul>

          <h3>Justificaciones (una línea cada una, como lo pide el enunciado)</h3>
          <ul>
            <li><b>HORARIO_ATENCION es entidad propia</b> porque el enunciado dice "una o más franjas por día": varias filas por estación y día.</li>
            <li><b>Servicios complementarios en catálogo + tabla intermedia</b> porque son "de un catálogo" y una estación ofrece varios (N:M).</li>
            <li><b>TIPO_CONECTOR es catálogo</b> porque el enunciado lo dice, y así los valores quedan controlados.</li>
            <li><b>TIPO_CORRIENTE es entidad y no un texto</b> porque la tarifa se define "según el tipo de corriente": necesita ser referenciable con una FK.</li>
            <li><b>potencia_kw va en CONECTOR</b> porque el enunciado dice que cada conector tiene "su propia potencia", distinta de la potencia máxima del cargador.</li>
            <li><b>ESTADO_CONECTOR con desde/hasta</b> porque pide "conocer el estado que tuvo a lo largo del tiempo": el estado actual solo no alcanza.</li>
            <li><b>disponibilidad_actual duplicada en CONECTOR</b> es desnormalización por <b>performance</b>, para no buscar el estado vigente en el historial en cada consulta del mapa.</li>
            <li><b>La disponibilidad se modela en CONECTOR y no en CARGADOR</b> porque el enunciado dice textualmente "se gestiona por conector".</li>
            <li><b>MANTENIMIENTO es entidad separada</b> porque es un "historial": varios por cargador, con fecha, tipo, técnico y descripción.</li>
            <li><b>nro_serie UNIQUE con PK subrogada</b>, para que un cambio de serie no se propague a todas las FK.</li>
            <li><b>TARIFA con id_estacion NULL = tarifa general de la red</b>: una sola entidad resuelve general y propias, sin duplicar estructura.</li>
            <li><b>La precedencia de la tarifa de la estación es lógica de negocio</b>, no del modelo: se busca primero la propia y, si no hay, la general.</li>
            <li><b>vigente_hasta nullable</b> para la vigencia abierta sin una fila extra.</li>
            <li><b>Dirección embebida en ESTACION</b> porque no se comparte ni se consulta por sí sola.</li>
            <li><b>Sin FK a otros servicios</b>: cada servicio tiene su propia base.</li>
          </ul>
        </details>

        <h2>2a) ¿SESION_CARGA está en tercera forma normal? (5 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2a</summary>
          <p><b>NO.</b> Dos violaciones distintas, y hay que dar <b>las dos</b>:</p>
          <ol>
            <li><b>Dependencia transitiva (viola 3FN).</b> <code>marca_vehiculo</code> y <code>modelo_vehiculo</code>
            no dependen de <code>id_sesion</code>: dependen de <code>patente</code>, que es un atributo no clave. La
            cadena es <b>sesión → patente → marca</b>. Si el mismo auto carga cien veces, la marca se repite cien
            veces. <b>Solución:</b> entidad <code>VEHICULO</code> (PK patente o id subrogado, con marca y modelo) —
            que además el enunciado ya ubica en el <b>Servicio III</b>, así que en SESION_CARGA queda únicamente la
            patente como dato, sin FK por ser de otra base.</li>
            <li><b>Grupo repetitivo (ni siquiera llega a 1FN).</b> <code>cobro_intento1_fecha</code>,
            <code>cobro_intento2_fecha</code>, <code>cobro_intento3_fecha</code> y sus resultados son el mismo
            atributo repetido tres veces con un número pegado al nombre. Si no cumple 1FN, no puede cumplir 3FN.
            <b>Solución:</b> entidad <code>INTENTO_COBRO</code> (id, id_sesion FK, nro_intento, fecha, resultado), que
            de paso saca el límite de tres del esquema.</li>
          </ol>
          <p class="mini"><b>En dos renglones:</b> "No. Marca y modelo dependen de patente, que no es clave —
          dependencia transitiva, van a la entidad VEHICULO. Además los tres cobro_intentoN son un grupo repetitivo
          que viola 1FN y deben ser la entidad INTENTO_COBRO."</p>
          <p class="mini"><b>De yapa, si te sobra renglón:</b> <code>LECTURA_CONSUMO</code> también tiene
          <code>id_usuario</code>, que es <b>redundante</b>: se deduce de <code>id_sesion</code>. No te lo preguntan
          —la pregunta es sobre SESION_CARGA— pero mencionarlo muestra que leíste el DER entero.</p>
        </details>

        <h2>2b) ¿Es correcto que haya FK hacia CONECTOR, TARIFA y USUARIO? (5 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2b</summary>
          <p><b>NO.</b> El enunciado dice que <b>cada servicio tiene su propia base de datos</b>. Una FK es una
          restricción de integridad referencial que el motor <b>solo puede verificar dentro de una misma base</b>.
          CONECTOR y TARIFA son del Servicio I, USUARIO del Servicio III.</p>
          <ul>
            <li>Se guarda el identificador como <b>un dato más</b>, <b>sin FK</b> ni integridad declarada.</li>
            <li>Se <b>copian los datos necesarios</b> al momento de la operación — que es justo lo que pide el punto 3.</li>
            <li>Se consulta por <b>API</b> cuando hace falta el dato actual, o se mantiene una copia local por
            <b>eventos</b>, aceptando consistencia eventual.</li>
            <li>La integridad pasa a ser responsabilidad de <b>la aplicación</b>.</li>
          </ul>
          <p class="mini"><b>No digas "ninguna FK es válida":</b> las de <code>RESERVA</code> y
          <code>LECTURA_CONSUMO</code> hacia <code>SESION_CARGA</code> <b>sí son correctas</b>, porque están dentro
          del Servicio II. Si dos servicios se referencian con FK, dejan de ser independientes: es un <b>monolito
          distribuido</b>, lo peor de los dos mundos.</p>
        </details>

        <h2>3) Tarifa corregida y comprobante que cambia (10 puntos)</h2>
        <details class="qa">
          <summary>Solución — 3</summary>
          <h3>Qué problema de modelado lo explica</h3>
          <p>SESION_CARGA guarda <b>una referencia</b> a la tarifa (<code>id_tarifa</code>) y no <b>el valor que se le
          aplicó a la conductora</b>. El comprobante <b>recalcula</b> leyendo la tarifa por su id, y como la
          corrección mantuvo la misma identificación, la fila que lee hoy ya no dice lo que decía el 10/10. El dato
          histórico quedó <b>atado a un dato mutable</b>.</p>
          <p class="mini">Versionar la tarifa <b>no alcanza</b>: versionar funciona cuando cada cambio crea una fila
          nueva, pero el enunciado dice que el área comercial <b>corrige manteniendo la identificación</b>. Ese camino
          está cerrado por diseño, así que la única salida es guardar el valor del lado de la sesión.</p>
          <h3>Qué datos agregaría y en qué entidad</h3>
          <p>En <b>SESION_CARGA</b>, los valores <b>congelados al cerrar la sesión</b>:</p>
          ${APP.code(`ALTER TABLE sesion_carga ADD COLUMN precio_kwh_aplicado  DECIMAL(10,2) NOT NULL;
ALTER TABLE sesion_carga ADD COLUMN cargo_fijo_aplicado  DECIMAL(10,2) NOT NULL;
ALTER TABLE sesion_carga ADD COLUMN franja_aplicada      VARCHAR(20)   NOT NULL;
ALTER TABLE sesion_carga ADD COLUMN tipo_corriente_aplicado VARCHAR(10) NOT NULL;
ALTER TABLE sesion_carga ADD COLUMN descuento_plan_aplicado DECIMAL(5,2) NOT NULL;  -- ver nota
-- kwh_entregados e importe_total ya existen: con estas columnas el importe
-- se puede RECALCULAR y VERIFICAR sin leer TARIFA nunca mas.`, { lang: "sql", label: "Columnas a agregar en SESION_CARGA" })}
          <p class="mini"><b>La columna que casi nadie pone y acá corresponde:</b> el Servicio III tiene "planes de
          suscripción <b>con descuento sobre la tarifa</b>". Ese descuento también es un dato que puede cambiar, así
          que el <b>porcentaje aplicado</b> tiene que congelarse igual que el precio. Si no, el comprobante se rompe
          por el otro lado.</p>
          <h3>¿Consistencia o performance?</h3>
          <p><b>Por consistencia.</b></p>
          <ul>
            <li>No se duplica para <b>evitar un join ni para acelerar</b> nada: se duplica para que el valor histórico
            <b>no cambie</b> cuando cambia la fuente.</li>
            <li>El enunciado lo pide textual: <b>"el importe cobrado debe poder auditarse tal como se le informó al
            conductor, incluso años después"</b>.</li>
            <li>La diferencia operativa: una desnormalización por <b>performance</b> <b>debe</b> mantenerse
            sincronizada; esta es un <b>snapshot inmutable</b> que <b>jamás</b> se actualiza. Si alguien la
            "sincroniza", rompe exactamente lo que vino a resolver.</li>
          </ul>
        </details>

        <h1 class="sec">Punto 2 · Arquitectura Parte II (50 puntos)</h1>

        <h2>1) La tabla de métricas — DISTINTO al de miércoles (8 puntos)</h2>
        <div class="card">
          <p>Sábado 19:30, quejas de conductores que no pueden iniciar cargas. <b>A las 18:45 se desplegó una nueva
          versión.</b> Interprete la evolución de <b>cada una</b> de las cuatro señales. ¿Es un problema de demanda?
          ¿Por qué? ¿Cuál de las señales <b>anticipó</b> el problema?</p>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Hora</th><th>Latencia p95</th><th>Tráfico (sol/min)</th><th>Errores (% 5xx)</th><th>Saturación (% pool de conexiones a la BD)</th></tr></thead>
            <tbody>
              <tr><td>17:30</td><td>0,8 s</td><td>415</td><td>0,3 %</td><td>54 %</td></tr>
              <tr><td>18:00</td><td>0,8 s</td><td>420</td><td>0,3 %</td><td>55 %</td></tr>
              <tr><td>18:30</td><td>0,9 s</td><td>418</td><td>0,4 %</td><td><b>61 %</b></td></tr>
              <tr><td>19:00</td><td>2,4 s</td><td>412</td><td>1,8 %</td><td><b>88 %</b></td></tr>
              <tr><td>19:30</td><td>4,9 s</td><td>405</td><td>4,1 %</td><td><b>97 %</b></td></tr>
            </tbody>
          </table></div>
        </div>
        <details class="qa">
          <summary>Solución — 2.1</summary>
          <h3>Señal por señal, que es como lo pide</h3>
          <ul>
            <li><b>Tráfico: plano.</b> 415 → 420 → 418 → 412 → 405. Se mantiene e incluso <b>baja levemente</b> al
            final, seguramente porque algunos conductores desisten al no poder iniciar la carga.</li>
            <li><b>Saturación: en ascenso sostenido.</b> 54% → 55% → <b>61%</b> → 88% → 97%. Es la <b>primera</b> que
            se mueve: a las 18:30 ya está 6 puntos arriba cuando latencia y errores todavía se ven normales.</li>
            <li><b>Latencia p95: se dispara después.</b> Estable en 0,8-0,9 s hasta las 18:30 y después 2,4 s y 4,9 s.
            Se multiplica por seis.</li>
            <li><b>Errores: suben al final.</b> 0,3% → 0,4% → 1,8% → 4,1%. Son los pedidos que superan el timeout y
            terminan en 5xx.</li>
          </ul>

          <h3>¿Es un problema de demanda? NO</h3>
          <p>Porque <b>el tráfico no aumentó</b>: llegan las mismas ~415 solicitudes por minuto que cuando el sistema
          respondía en 0,8 s con 54% de saturación. <b>El sistema recibe la misma carga y responde peor</b>, así que
          la causa <b>no es externa</b>: es interna, del servicio o de su base de datos.</p>
          <p class="mini">Este es exactamente el razonamiento inverso al del parcial de miércoles, donde el tráfico se
          desplomaba un 98% y las métricas "mejoraban". <b>En los dos casos la primera columna que hay que mirar es el
          tráfico</b>, porque es la que decide si la causa es externa o interna.</p>

          <h3>¿Cuál señal anticipó el problema? La SATURACIÓN</h3>
          <p>A las <b>18:30</b> la saturación ya saltó de 54-55% a <b>61%</b>, mientras la latencia seguía en 0,9 s y
          los errores en 0,4%. Es decir que <b>media hora antes</b> de que el usuario notara algo, la saturación ya
          lo estaba avisando.</p>
          <p>El orden no es casual y conviene escribirlo: <b>primero satura el recurso, después sube la latencia, al
          final aparecen los errores</b>. La saturación es la <b>señal predictiva</b> de las cuatro — es la única que
          avisa cuando todavía se puede hacer algo — y por eso la alarma conviene ponerla ahí y no en los errores,
          que llegan cuando el usuario ya se dio cuenta.</p>

          <h3>Causa probable y qué hacer</h3>
          <p>El recurso que satura es el <b>pool de conexiones a la base</b>: al 97% casi no quedan conexiones libres,
          así que los pedidos hacen cola <b>esperando una conexión</b>, no esperando a la base. Y el enunciado pone la
          pista: <b>a las 18:45 se desplegó una versión nueva</b>, justo entre la medición buena y la mala. La
          correlación temporal es tan fuerte que la primera acción es <b>volver a la versión anterior</b>
          (<i>rollback</i>) y recién después investigar con calma.</p>
          <p>Qué suele traer una versión que satura el pool:</p>
          <ul>
            <li>Una <b>consulta sin índice</b> que ahora tarda y retiene la conexión más tiempo.</li>
            <li>El <b>problema N+1</b> del ORM: donde antes había una consulta ahora hay cientos.</li>
            <li>Conexiones que <b>no se devuelven</b> al pool — una fuga.</li>
            <li>Transacciones abiertas más tiempo del necesario.</li>
          </ul>
          <p class="mini"><b>Ojo con la respuesta fácil:</b> "agrandar el pool" o "agregar instancias" <b>no</b> es la
          respuesta. Más instancias abren más conexiones contra <b>la misma base</b> y la saturan antes. Lo que hay
          que decir es rollback primero, y después <b>trazas distribuidas</b> y el registro de consultas lentas para
          encontrar la consulta culpable.</p>
          <div class="callout key">
            <div class="callout-title">La frase para la hoja</div>
            <p>"<b>No es un problema de demanda</b>: el tráfico se mantuvo plano en ~415 sol/min mientras la latencia
            se multiplicó por seis, así que la causa es <b>interna</b>. La señal que <b>anticipó</b> fue la
            <b>saturación</b>, que a las 18:30 ya subía cuando latencia y errores aún eran normales. El patrón es
            saturación → latencia → errores, y correlaciona con el <b>despliegue de las 18:45</b>: primera acción,
            <b>rollback</b>; después, trazas y consultas lentas para encontrar qué retiene las conexiones."</p>
          </div>
        </details>

        <h2>2) Integración con la pasarela de pagos (12 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2.2</summary>
          <h3>Mecanismo</h3>
          <p><b>Mensajería asincrónica con un broker de colas</b> (RabbitMQ) más un <b>worker de cobros</b> separado,
          con <b>patrón Outbox</b>. El cobro sale del camino sincrónico: el negocio ya aceptó que sea diferido, así
          que no hay motivo para que la conductora espere a un tercero intermitente para que se le libere el
          conector.</p>
          ${APP.uml(`flowchart LR
    A["App del conductor"] -->|"HTTPS"| S["Servicio II<br/>Sesiones de Carga"]
    S -->|"1. cierra sesion + escribe outbox<br/>misma transaccion"| DB[("BD Servicio II")]
    S -->|"2. publica CobroPendiente<br/>AMQP 5672"| B{{"«broker» RabbitMQ<br/>cola cobros"}}
    B -->|"3. consume"| W["Worker de cobros<br/>xN instancias"]
    W -->|"4. POST /pagos  Idempotency-Key<br/>timeout 3s + backoff + circuit breaker"| P["«externo»<br/>Pasarela de pagos"]
    W -->|"5. ACK recien tras exito"| B
    W -->|"registra INTENTO_COBRO"| DB
    B -.->|"tras N fallos"| DLQ{{"DLQ cobros<br/>+ alerta"}}`, "Flujo del cobro diferido")}
          <ol>
            <li>Termina la carga. El servicio <b>cierra la sesión en su base</b> y, en la <b>misma transacción</b>,
            escribe el cobro en una tabla <b>outbox</b>.</li>
            <li>Responde al instante: el conector se libera y la conductora se va. El cobro queda <b>pendiente</b>, con
            su estado visible en la app.</li>
            <li>Un <b>job programado</b> (tipo cron) lee el outbox y publica el mensaje. El outbox existe para que no pase que se cierre la sesión y se pierda el cobro, o al revés.</li>
            <li>Si hubiera <b>varios canales o destinos</b>, va <b>una cola por canal</b>, para que cada uno se reintente por separado y un reintento no repita el que ya salió.</li>
            <li>El <b>worker</b> consume y llama a la API REST de la pasarela.</li>
            <li>Si sale bien, <b>da el ACK</b> y el broker borra el mensaje.</li>
          </ol>
          <h3>(i) La intermitencia de la pasarela</h3>
          <ul>
            <li><b>Timeout corto y explícito</b> (3 a 5 s, nunca los 30 que a veces tarda). <b>Esto es lo que resuelve
            el agotamiento de hilos</b>: ningún hilo queda bloqueado medio minuto.</li>
            <li><b>Reintentos con espera creciente</b> (1 s, 2 s, 4 s, 8 s), para no rematar a un servicio que ya está
            en problemas.</li>
            <li><b>Circuit breaker</b>: si falla un porcentaje alto de llamadas seguidas, se abre y deja de llamar un
            rato; después prueba con una sola. Evita la <b>falla en cascada</b>.</li>
            <li>Y lo de fondo: aunque la pasarela tarde 30 s, <b>eso ya no le pega al conductor</b>, porque la espera
            ocurre en el worker.</li>
          </ul>
          <h3>(ii) Si el worker falla en medio del procesamiento</h3>
          <ul>
            <li><b>ACK manual y posterior</b>: se confirma el mensaje <b>recién después</b> de que la pasarela
            respondió, nunca al recibirlo.</li>
            <li>Si el worker muere antes del ACK, el broker <b>no borró el mensaje</b> y lo <b>reentrega</b> a otro. No
            se pierde ningún cobro.</li>
            <li>Mensajes <b>persistentes</b> y cola <b>durable</b>, para sobrevivir a un reinicio del broker.</li>
            <li>Además, cada intento se registra en <code>INTENTO_COBRO</code>, que es lo que el enunciado pide cuando
            dice "conservando el resultado de cada intento".</li>
          </ul>
          <h3>(iii) Los pedidos duplicados</h3>
          <ul>
            <li><b>Idempotencia</b>, obligatoria justamente <b>por culpa de (ii)</b>: el broker garantiza <b>al menos
            una</b> entrega, no exactamente una.</li>
            <li>Acá es <b>más grave que en cualquier otro punto</b>, porque un duplicado significa <b>cobrarle dos
            veces a la conductora</b>. El enunciado dice que ya pasó.</li>
            <li>Se implementa con una <b>clave de idempotencia</b> por cobro (<code>id_sesion</code>) guardada con
            restricción <b>UNIQUE</b>. Antes de llamar, el worker verifica; si ya se cobró, descarta y da el ACK.</li>
            <li>Y además se <b>envía esa clave a la pasarela</b> en la cabecera <code>Idempotency-Key</code>, que es el
            estándar de las pasarelas de pago: así, aunque el reintento llegue del otro lado, <b>la pasarela misma</b>
            reconoce la operación y no vuelve a cobrar. Es la doble protección que se espera acá.</li>
          </ul>
          <h3>(iv) Los que nunca pueden procesarse</h3>
          <ul>
            <li>Después de <b>N reintentos</b>, el mensaje va a una <b>DLQ</b> en vez de reintentarse para siempre.</li>
            <li>Así <b>no bloquea la cola</b> y el resto de los cobros sigue saliendo.</li>
            <li><b>Alerta cuando la DLQ tiene mensajes</b>, con revisión manual y reproceso. Una DLQ que nadie mira es
            un cementerio — y acá son cobros sin hacer, o sea <b>plata que no se factura</b>.</li>
            <li>Casos típicos: tarjeta vencida, fondos insuficientes, medio de pago dado de baja. No se arreglan
            reintentando: hay que avisarle al usuario y pedirle otro medio de pago.</li>
          </ul>
        </details>

        <h2>3) Caché del mapa y las fichas (12 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2.3</summary>
          <h3>a) Qué cachear y con qué expiración</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Dato</th><th>¿Se cachea?</th><th>Expiración</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><td><b>Ficha de la estación</b> (datos, horarios, servicios, tipos de conector)</td><td><b>Sí</b></td><td><b>1 a 24 h</b></td><td>"Cambia pocas veces por semana": muchísima lectura, casi nada de escritura. Unas horas de atraso no hacen daño.</td></tr>
              <tr><td><b>Tarifas vigentes</b></td><td><b>Sí</b></td><td><b>5 a 15 min + invalidación explícita</b></td><td>Cambian una vez por mes pero "pueden corregirse en cualquier momento": el TTL corto acota el daño, la invalidación lo elimina.</td></tr>
              <tr><td><b>Disponibilidad de los conectores</b></td><td><b>NO</b></td><td>—</td><td><b>Cambia en cuestión de segundos.</b> Refrescarla todo el tiempo es mucho procesamiento <b>sin ganancia real</b>, y con un TTL mayor el mapa mostraría como <b>libre un conector ya ocupado</b>. Se consulta siempre la <b>fuente de verdad</b>.</td></tr>
              <tr><td><b>Validación de una reserva o una sesión</b></td><td><b>NO</b></td><td>—</td><td>Siempre contra la fuente de verdad.</td></tr>
              <tr><td><b>Lista de las 1.200 estaciones</b> (id, nombre, coordenadas)</td><td><b>Sí</b></td><td><b>Horas, en CDN</b></td><td>Prácticamente estática y la pide todo el mundo: se sirve desde el borde y no toca el backend.</td></tr>
              <tr><td><b>"Mis cargas"</b> (datos personales del conductor)</td><td><b>NO</b></td><td>—</td><td><b>Dato personal y distinto por usuario</b>: no se gana nada porque no se repite entre usuarios, y se arriesga una fuga. Se marca la respuesta como privada y sin almacenamiento, para que no quede en CDN ni en proxies.</td></tr>
            </tbody>
          </table></div>
          <p><b>El cálculo que conviene escribir:</b> 40.000 consultas por minuto concentradas "casi siempre sobre las
          mismas estaciones". Si las 100 más pedidas se cachean 1 hora, generan <b>100 consultas por hora</b> contra
          la base en vez de decenas de miles por minuto. Ahí cae el 80% de CPU. Esa es la justificación, no "mejora la
          performance".</p>
          <p class="mini"><b>La regla:</b> el TTL se elige por <b>cuánto tolera desactualizarse cada dato</b>, no con
          un número parejo. Por eso hay tres TTL distintos en la misma pantalla.</p>

          <h3>b) Dónde ubicarla y cómo evitar la tarifa vieja</h3>
          <ul>
            <li><b>Caché compartida en memoria (Redis), como componente aparte.</b> Es lo central: los servicios corren
            en <b>varias instancias</b>, así que una caché local en la memoria de cada una tendría <b>N copias
            distintas</b> y sería imposible garantizar la invalidación — borrás en una y las otras siguen devolviendo
            lo viejo.</li>
            <li><b>CDN / caché HTTP en el borde</b> para lo público y estático: la lista de estaciones, el mapa, las
            imágenes, el código de la app.</li>
            <li><b>Caché del navegador</b> para recursos estáticos versionados.</li>
            <li><b>Nada personalizado en CDN</b>, porque es caché compartida.</li>
          </ul>
          <p><b>Para que no se informe una tarifa desactualizada: invalidación activa en la escritura</b>, no esperar
          al vencimiento.</p>
          <ol>
            <li>Cuando el área comercial corrige una tarifa, el Servicio I <b>en la misma operación</b> purga las
            claves afectadas: <code>tarifas:estacion:45</code> y <code>ficha:estacion:45</code>, más las de la tarifa
            general si se tocó esa.</li>
            <li>La siguiente consulta da fallo de caché, va a la base y <b>repuebla con el valor nuevo</b>
            (<i>cache-aside</i> con invalidación en escritura).</li>
            <li>Equivalente: <b>versionar la clave</b> (<code>estacion:45:v8</code>) y subir la versión al corregir.</li>
            <li>Si quien corrige es otro servicio, el aviso viaja por un <b>evento</b> (<code>TarifaCorregida</code>) al
            que la caché se suscribe.</li>
          </ol>
          <p class="mini">El TTL corto <b>acota</b> el problema; la invalidación lo <b>elimina</b>. Se usan los dos: la
          invalidación como mecanismo principal y el TTL como red de seguridad por si un evento se pierde. Y del otro
          lado: aunque se informe mal la tarifa, el <b>importe cobrado</b> no se recalcula desde la caché, porque se
          congela en la sesión (punto 1.3).</p>

          <h3>c) Cómo comprobaría que cumple su objetivo</h3>
          <ul>
            <li><b>Tasa de aciertos</b> (<i>hit ratio</i>): es la métrica propia de la caché. Con la concentración que
            describe el enunciado debería superar el <b>90%</b>. Si da bajo, el TTL es muy corto o la clave está mal
            elegida.</li>
            <li><b>CPU de la base del Servicio I</b>: tiene que bajar del 80% a un valor cómodo. Es el síntoma que
            originó todo, así que es <b>la</b> prueba.</li>
            <li><b>Consultas por minuto contra la base</b>: la caída esperable es de órdenes de magnitud.</li>
            <li><b>Latencia p95</b> de la ficha vista por el usuario, no el promedio.</li>
            <li>Medir <b>antes y después</b> en el mismo horario pico, contra la línea base.</li>
          </ul>
          <p class="mini"><b>Si te sobra espacio, nombrá los riesgos aunque no los pidan:</b> datos obsoletos ·
          <b>estampida</b> (al vencer una clave muy pedida, miles de solicitudes van juntas a la base: se mitiga
          dejando que <b>una sola</b> repueble) · la caché como nuevo punto único de falla (Redis replicado y que la
          app degrade contra la base si no responde) · fuga de datos personales si se cachea lo privado.</p>
        </details>

        <h2>4a) Monolito modular o servicios (6 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2.4a</summary>
          <p><b>Monolito modular</b>, con tres módulos que respetan los límites ya definidos (Estaciones y Cargadores,
          Sesiones de Carga, Usuarios y Vehículos) y <b>un esquema de base separado por módulo</b>.</p>
          <p class="mini">Los dos caminos pueden aprobar si están bien justificados: se corrige la <b>justificación con
          atributos definidos</b> y el <b>trade-off</b>, no la palabra. Pero con <b>6 personas y 4 meses</b> para el
          <b>primer</b> lanzamiento, el monolito modular es lo más defendible.</p>
          <h3>Tres atributos de calidad, definidos</h3>
          <ul>
            <li><b>Mantenibilidad</b> — <i>facilidad para entender, modificar y corregir el sistema con el equipo
            disponible</i>. Con 6 desarrolladores, microservicios imponen despliegues independientes, trazas
            distribuidas, consistencia eventual y Sagas: trabajo de infraestructura que se come buena parte de los 4
            meses.</li>
            <li><b>Escalabilidad</b> — <i>capacidad de sostener más carga agregando recursos</i>. El pico de <b>x8</b>
            del Servicio II en fines de semana largos <b>no obliga a separar</b>: se cubre escalando el monolito
            <b>horizontalmente</b> (más instancias detrás del balanceador, con autoescalado), más caché para el
            Servicio I y cola para el cobro diferido. El costo aceptado es que se escala todo junto.</li>
            <li><b>Modificabilidad</b> — <i>costo de cambiar el sistema sin romper lo demás</i>. Los módulos con
            límites por dominio y base separada permiten <b>extraer el Servicio III</b> más adelante — que es el
            candidato real, porque maneja datos personales y medios de pago y "podría reutilizarse en otros
            productos" — sin reescribir.</li>
          </ul>
          <p class="mini">Un cuarto, si querés: <b>seguridad</b> — <i>confidencialidad e integridad de los datos</i> —
          para argumentar que el Servicio III se aísla desde el día uno en su propio esquema, con control de acceso
          propio y cifrado en reposo, aunque todavía no sea un proceso aparte.</p>
          <div class="callout key">
            <div class="callout-title">El trade-off, que es lo que cierra el punto</div>
            <p>"Elijo monolito modular priorizando <b>mantenibilidad</b> y <b>eficiencia de desempeño</b> (sin latencia de red entre módulos), <b>resignando escalado granular</b>: en los fines de semana largos escalo todo el
            monolito aunque solo el Servicio II lo necesite, lo que cuesta más infraestructura de la necesaria. Lo
            acepto porque operar microservicios con 6 personas en 4 meses cuesta más, y dejo los límites marcados para
            extraer primero el Servicio III."</p>
          </div>
        </details>

        <h2>4b) Diagrama de componentes y despliegue (6 puntos)</h2>
        <details class="qa">
          <summary>Solución — 2.4b</summary>
          ${APP.uml(`flowchart TB
    subgraph CLI["Clientes"]
      W["Sitio web<br/>conductores<br/>«liviano desacoplado»"]
      AP["App movil<br/>conductores<br/>«hibrida»"]
      PO["Panel web operadores<br/>empresa y socias<br/>«pesado / SPA»"]
    end
    CDN["«CDN»<br/>mapa, estaticos, imagenes"]
    LB["«balanceador»<br/>HTTPS 443<br/>health checks"]
    GW["«API Gateway»<br/>valida JWT, rate limit<br/>termina TLS"]
    subgraph APP["Nodo de aplicacion — N instancias, autoescalado x8"]
      M1["Modulo I<br/>Estaciones y Cargadores"]
      M2["Modulo II<br/>Sesiones de Carga"]
      M3["Modulo III<br/>Usuarios y Vehiculos<br/>+ emisor de tokens"]
    end
    WK["Worker de cobros<br/>xN"]
    RD[("«cache» Redis<br/>fichas, tarifas, disponibilidad")]
    BR{{"«broker» RabbitMQ<br/>AMQP 5672"}}
    DB1[("BD Servicio I")]
    DB2[("BD Servicio II<br/>+ replica de lectura")]
    DB3[("BD Servicio III<br/>cifrada en reposo")]
    TS[("«serie de tiempo»<br/>lecturas de consumo")]
    PG["«externo»<br/>Pasarela de pagos"]
    W --> CDN
    AP --> CDN
    PO --> CDN
    CDN --> LB
    LB --> GW
    GW --> M1
    GW --> M2
    GW --> M3
    M1 --> RD
    M1 --> DB1
    M2 --> DB2
    M2 --> TS
    M2 --> BR
    M3 --> DB3
    BR --> WK
    WK -->|"timeout 3s, reintentos,<br/>circuit breaker, Idempotency-Key"| PG
    BR -.->|"tras N fallos"| DLQ{{"DLQ + alerta"}}`, "Componentes y despliegue — monolito modular")}
          <h3>Qué hay que saber explicar</h3>
          <ul>
            <li><b>Clientes:</b> tres. El panel de operadores es el único con el requisito de que las <b>socias solo
            vean sus estaciones</b>, que se resuelve con un <b>alcance en el token</b> (ver 4c) y filtrado <b>en el
            servidor</b>, nunca en la pantalla.</li>
            <li><b>CDN:</b> mapa, estáticos e imágenes. Saca ancho de banda del origen.</li>
            <li><b>Balanceador:</b> HTTPS en el 443, <b>health checks</b> para sacar de rotación lo caído. Duplicado,
            para no ser punto único de falla.</li>
            <li><b>API Gateway:</b> única puerta, <b>valida el JWT</b>, limita pedidos por cliente.</li>
            <li><b>Instancias:</b> <b>stateless</b> (condición para escalar horizontal) con <b>autoescalado</b> para el
            x8 de los fines de semana largos.</li>
            <li><b>Redis:</b> caché compartida entre instancias (punto 3).</li>
            <li><b>RabbitMQ + worker + DLQ:</b> cobro diferido (punto 2).</li>
            <li><b>Tres bases separadas</b>, sin FK entre ellas (punto 1.2b). La del Servicio II con <b>réplica de
            lectura</b> para indicadores. La del Servicio III <b>cifrada en reposo</b>.</li>
            <li><b>Base de series de tiempo</b> para las <b>lecturas periódicas de potencia y energía</b>: son
            millones de registros de estructura simple que solo se consultan por rango. Es el candidato claro a salir
            de la relacional, y nombrarlo suma.</li>
            <li><b>Pasarela de pagos</b> como componente externo, alcanzada <b>solo</b> desde el worker.</li>
          </ul>
          <p class="mini"><b>Si lo dibujás a mano:</b> tres columnas — clientes, borde (CDN, balanceador, gateway),
          aplicación — y abajo bases y externos. Rotulá <b>todos</b> los conectores con protocolo y puerto (HTTPS 443,
          AMQP 5672) y poné el <b>xN</b> en lo que escala.</p>
        </details>

        <h2>4c) Sesiones y contenido del token — DISTINTO al de miércoles (6 puntos)</h2>
        <div class="card">
          <p>¿Cómo manejaría las <b>sesiones de usuario</b>? Si los servidores fueran <b>stateless</b>, ¿qué
          información incluiría <b>el token</b> y cómo lo <b>validarían los servicios sin consultar al servicio de
          usuarios en cada solicitud</b>?</p>
        </div>
        <details class="qa">
          <summary>Solución — 2.4c</summary>
          <h3>Cómo manejaría las sesiones</h3>
          <p>Con <b>tokens JWT firmados</b>, sin estado en el servidor. El motivo está en el propio enunciado: los
          servicios corren en <b>varias instancias detrás de un balanceador</b>. Con sesión en memoria del servidor
          (stateful), la instancia B <b>no tiene</b> la sesión que creó la instancia A, y el usuario se desloguea al
          azar. Las salidas son tres y conviene nombrarlas para descartar dos:</p>
          <ul>
            <li><b>Sticky sessions</b> (el balanceador manda siempre a la misma instancia): es un <b>parche malo</b>
            que atenta contra dos atributos a la vez — <b>escalabilidad horizontal</b> (la carga queda mal repartida,
            justo lo que no querés con un pico de x8) y <b>disponibilidad</b> (si esa instancia se cae, <b>se pierde la
            sesión igual</b>).</li>
            <li><b>Sesión en memoria compartida</b> (Redis): funciona y permite revocar al instante, pero agrega
            <b>una consulta de red por cada pedido</b> y convierte a Redis en punto crítico.</li>
            <li><b>JWT</b>: el servidor <b>no guarda nada</b>, los datos viajan con el cliente firmados. Es la que
            pide el enunciado al decir "si los servidores fueran stateless".</li>
          </ul>

          <h3>Qué información incluiría el token</h3>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Claim</th><th>Qué lleva</th><th>Para qué, en este sistema</th></tr></thead>
            <tbody>
              <tr><td><code>sub</code></td><td>Id del usuario</td><td>Quién es. <b>El id, no el nombre ni el mail.</b></td></tr>
              <tr><td><code>rol</code></td><td>CONDUCTOR · OPERADOR_RED · OPERADOR_SOCIA</td><td>Autorizar sin consultar al Servicio III. Los dos tipos de operador existen porque el enunciado distingue "operadores de la empresa <b>o de socias</b>"</td></tr>
              <tr><td><code>id_empresa</code></td><td>Empresa a la que pertenece el operador</td><td><b>El requisito de que las socias "solo vean sus estaciones"</b>: el alcance viaja en el token y el servidor filtra por él</td></tr>
              <tr><td><code>plan</code></td><td>Plan de suscripción</td><td>Opcional: evita consultar el descuento en cada tarificación. <b>Con cuidado</b>, porque si cambia el plan el token sigue diciendo el viejo</td></tr>
              <tr><td><code>exp</code></td><td>Vencimiento</td><td><b>5 a 15 minutos.</b> Es la única defensa real contra un token robado</td></tr>
              <tr><td><code>iat</code></td><td>Momento de emisión</td><td>Trazabilidad</td></tr>
              <tr><td><code>iss</code></td><td>Quién lo emitió</td><td>Rechazar tokens de otro emisor</td></tr>
              <tr><td><code>aud</code></td><td>Para quién sirve</td><td>Que un token de la app no sirva en el panel de operadores</td></tr>
              <tr><td><code>jti</code></td><td>Id único del token</td><td>Permite una lista negra para revocar casos urgentes</td></tr>
            </tbody>
          </table></div>
          <p class="mini"><b>Qué NO incluir, que también se evalúa:</b> contraseñas, documentos, <b>medios de pago</b>,
          patentes, el mail. La razón técnica exacta: el payload de un JWT está <b>codificado en Base64, no
          cifrado</b> — Base64 es una codificación reversible sin ninguna clave, así que <b>cualquiera que intercepte
          el token lee el contenido</b> con solo decodificarlo. La firma protege que no se <b>modifique</b> sin que se
          note, no que se <b>lea</b>. Tampoco datos que cambien seguido ni nada largo, porque el token viaja en una
          cabecera <b>en cada pedido</b>.</p>

          <h3>Cómo lo validan los servicios sin consultar al servicio de usuarios</h3>
          <p>Con <b>firma asimétrica</b>, por ejemplo con el algoritmo <b>RS256</b>. Es la respuesta que la
          pregunta está pidiendo:</p>
          <ol>
            <li>El Servicio III (el emisor) firma el token con una <b>clave privada</b> que <b>no comparte con
            nadie</b>.</li>
            <li>Publica <b>una sola vez</b> la <b>clave pública</b> correspondiente en una dirección conocida.</li>
            <li><b>El API Gateway o cada servicio</b> <b>se baja esa clave pública al arrancar</b> y la guarda en
            memoria, cacheada. Una vez, no por pedido.</li>
            <li>En cada solicitud, se <b>verifica la firma localmente</b> con la clave pública y se chequea
            <code>exp</code>, <code>iss</code> y <code>aud</code>. Si cierra, se leen los roles del payload y se
            autoriza. <b>Cero llamadas de red.</b></li>
          </ol>
          <p>La analogía: es un <b>pasaporte</b>. El oficial de migraciones lo valida <b>mirando el sello</b>, no
          llamando por teléfono al país que lo emitió. Puede hacerlo porque conoce cómo se ve un sello auténtico.</p>
          <p class="mini"><b>La alternativa más simple es firma simétrica</b>: una clave secreta compartida entre
          todos. Funciona y es más fácil, pero <b>cualquier servicio que la tenga puede emitir tokens</b>, no solo
          validarlos: si uno se ve comprometido, se falsifican tokens de todo el sistema. Con asimétrica, el que valida
          <b>solo puede validar</b>. Marcar esta diferencia es lo que separa la respuesta completa de la aceptable.</p>

          <h3>El problema que queda y cómo se resuelve</h3>
          <p><b>Un JWT no se puede revocar</b>: si das de baja a un operador, su token sigue sirviendo hasta que
          venza. Se maneja con tres cosas:</p>
          <ul>
            <li><b>Vencimiento corto</b> (5-15 min): acota la ventana de daño.</li>
            <li><b>Refresh token</b> de vida larga, guardado <b>del lado del servidor</b> y por lo tanto <b>sí
            revocable</b>: con él se piden tokens nuevos sin volver a loguearse.</li>
            <li><b>Lista negra por <code>jti</code></b> para los casos urgentes, aceptando que eso introduce una
            consulta — por eso se usa solo como excepción, no como regla.</li>
          </ul>
          <div class="callout key">
            <div class="callout-title">La frase para la hoja</div>
            <p>"Sesiones <b>stateless con JWT</b>, porque con varias instancias detrás de un balanceador la sesión en
            memoria obliga a sticky sessions, que no sobreviven la caída de una instancia. El token lleva
            <b>sub, roles, id_empresa (el alcance de las socias), exp corto, iss, aud y jti</b>, y nunca datos
            sensibles, porque está <b>firmado pero no cifrado</b>. Los servicios lo validan <b>sin consultar al
            Servicio III</b> porque este firma con su <b>clave privada</b> y publica la <b>clave pública</b>, que cada
            servicio descarga al arrancar y usa para verificar la firma localmente. El costo es que <b>no se puede
            revocar</b>, y se mitiga con vencimiento corto más refresh token revocable."</p>
          </div>
        </details>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Para seguir</div>
          <p>Si algo de acá no te cerró, está explicado desde cero en el apunte.</p>
          <button class="btn" data-go="p2-fundamentos" type="button">Ir al apunte completo</button>
          <button class="btn" data-go="p2-parcial-2026" type="button">El parcial de miércoles</button>
        </div>
      `;
    },
  });
})();
