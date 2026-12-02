/* ============================================================
   P2 · Apunte de FUNDAMENTOS — para entender, no para repasar
   APUNTE PRINCIPAL del 2do parcial. Reemplaza al resumen imprimible.
   Parte A modelado de datos (4 secciones) + Parte B arquitectura (9) + 26 preguntas
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p2-fundamentos",
    title: "📖 Apunte completo (empezá acá)",
    tag: "📖",
    group: "Apunte y guía (P2)",
    resumen: "El apunte principal: modelado de datos y arquitectura desde cero, con 26 preguntas de autoevaluación",
    keywords: ["fundamentos", "basico", "entender", "cliente servidor", "ip", "puerto", "dns", "http", "https", "request", "response", "api", "rest", "codigos de estado", "analogia", "entidad", "clave primaria", "clave foranea", "cardinalidad", "der", "formas normales", "1fn", "2fn", "3fn", "desnormalizacion", "snapshot", "orm", "hibernate", "impedance mismatch", "sql", "nosql", "persistencia", "escalar", "balanceador", "stateless", "jwt", "cache", "cdn", "cola", "broker", "idempotencia", "circuit breaker", "monolito", "microservicios", "gateway", "spa", "pwa", "seguridad", "hash", "tls", "metricas", "logs", "trazas", "slo", "atributos de calidad", "trade-off", "autoevaluacion"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Apunte completo del 2do parcial</div>
          <h1>Todo, explicado desde cero</h1>
          <p class="lead">Este es <b>el apunte</b>: cubre los dos temas del parcial —<b>modelado de datos</b> y <b>arquitectura</b>— explicados desde cero, con analogías de la vida real y, en cada concepto, <b>qué frase del enunciado lo dispara</b>. Reemplaza al resumen imprimible, que queda como consulta rápida.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">🖨️ Para imprimir</div>
          <p>Se imprime con cada sección en hoja nueva y el índice adelante.</p>
          <button class="btn js-print" type="button">Imprimir el apunte completo (A4)</button>
        </div>

        <div class="callout key">
          <div class="callout-title">Cómo usar este apunte</div>
          <p>Cada concepto tiene siempre las mismas seis partes: <b>qué es</b> en una frase ·
          <b>ejemplo</b> de la vida real · <b>cómo funciona</b> paso a paso · <b>pros y contras</b> con el atributo de
          calidad entre paréntesis · <b>cuándo lo nombrás en el parcial</b>, o sea qué frase del enunciado lo dispara.
          Lo más valioso para el examen es esa última parte: es la que traduce <b>enunciado → respuesta</b>.</p>
          <p class="mini">Las secciones están en orden de dependencia: cada una usa lo de la anterior. Si vas directo a
          la 4 sin leer la 1, algunas palabras no van a cerrar.</p>
        </div>

        <h2 id="indice-fund">Índice</h2>
        <p class="mini"><b>Parte A — Modelado de datos</b> (50 puntos del parcial) · <b>Parte B — Arquitectura</b>
        (los otros 50). Se aprueba <b>cada tema por separado</b> con el 60%, así que no se compensan entre sí.</p>
        <div class="indice-fund">
          <div>
            <h4>A1 · Datos: las piezas</h4>
            <ol>
              <li>Entidad y atributo</li>
              <li>Clave primaria</li>
              <li>Clave foránea</li>
              <li>Relación, cardinalidad y modalidad</li>
              <li>Historial</li>
              <li>Vigencia</li>
              <li>Cómo armar un DER en 7 pasos</li>
              <li>Cómo justificar una decisión</li>
            </ol>
          </div>
          <div>
            <h4>A2 · Formas normales</h4>
            <ol>
              <li>La redundancia y sus anomalías</li>
              <li>Primera forma normal</li>
              <li>Segunda forma normal</li>
              <li>Tercera forma normal</li>
              <li>Cómo auditar un DER dado</li>
            </ol>
          </div>
          <div>
            <h4>A3 · Desnormalización</h4>
            <ol>
              <li>Qué es desnormalizar</li>
              <li>Por performance</li>
              <li>Por consistencia (el snapshot)</li>
            </ol>
          </div>
          <div>
            <h4>A4 · ORM y NoSQL</h4>
            <ol>
              <li>Persistencia (y DAO)</li>
              <li>Qué se persiste y qué no</li>
              <li>ORM</li>
              <li>Impedance mismatch</li>
              <li>Herencia en Hibernate</li>
              <li>SQL vs. NoSQL</li>
            </ol>
          </div>
          <div>
            <h4>B5 · Bases</h4>
            <ol>
              <li>Cliente y servidor</li>
              <li>Red e IP</li>
              <li>Puerto</li>
              <li>DNS</li>
              <li>HTTP y HTTPS</li>
              <li>Request y response</li>
              <li>API y REST</li>
              <li>Códigos de estado</li>
            </ol>
          </div>
          <div>
            <h4>B6 · Escalar</h4>
            <ol>
              <li>Instancia</li>
              <li>Vertical vs. horizontal</li>
              <li>Balanceador de carga</li>
              <li>Stateless vs. stateful</li>
              <li>Sesión vs. JWT</li>
              <li>Qué lleva adentro un JWT</li>
              <li>Autoescalado</li>
            </ol>
          </div>
          <div>
            <h4>B7 · Velocidad</h4>
            <ol>
              <li>Caché (y TTL)</li>
              <li>CDN</li>
              <li>Object storage</li>
              <li>Réplica de lectura</li>
            </ol>
          </div>
          <div>
            <h4>B8 · Comunicación</h4>
            <ol>
              <li>Sincrónico vs. asincrónico</li>
              <li>Cola y broker</li>
              <li>Pub/sub</li>
              <li>Saga</li>
              <li>Coreografía vs. orquestación</li>
              <li>Outbox y CDC</li>
              <li>Versionar la API</li>
              <li>Reintentos, idempotencia y DLQ</li>
              <li>Timeout y circuit breaker</li>
              <li>Webhook y WebSocket</li>
              <li>GraphQL vs. REST</li>
            </ol>
          </div>
          <div>
            <h4>B9 · Estructura</h4>
            <ol>
              <li>Monolito</li>
              <li>Monolito modular</li>
              <li>Microservicios</li>
              <li>SOA</li>
              <li>Service Registry</li>
              <li>API Gateway</li>
            </ol>
          </div>
          <div>
            <h4>B10 · Clientes</h4>
            <ol>
              <li>Cliente liviano</li>
              <li>Liviano desacoplado</li>
              <li>Cliente pesado y SPA</li>
              <li>Nativa, híbrida y PWA</li>
              <li>Trabajo sin conexión</li>
              <li>Qué atributo aporta cada cliente</li>
            </ol>
          </div>
          <div>
            <h4>B11 · Seguridad</h4>
            <ol>
              <li>Autenticación vs. autorización</li>
              <li>Hash de contraseñas</li>
              <li>HTTPS y TLS</li>
              <li>Firma digital</li>
              <li>Las tres propiedades y los riesgos</li>
            </ol>
          </div>
          <div>
            <h4>B12 · Observabilidad</h4>
            <ol>
              <li>Métricas (y percentiles)</li>
              <li>Logs</li>
              <li>Trazas distribuidas</li>
              <li>Las cuatro señales doradas</li>
              <li>Cuando las métricas mejoran y está roto</li>
              <li>Cuando el tráfico no se mueve</li>
              <li>Alertas</li>
              <li>SLI/SLO/SLA · RPO/RTO</li>
            </ol>
          </div>
          <div>
            <h4>B13 · Nube y despliegue</h4>
            <ol>
              <li>Contenedor y orquestador</li>
              <li>IaaS, PaaS y SaaS</li>
              <li>Desplegar sin cortar el servicio</li>
            </ol>
          </div>
          <div>
            <h4>B14 · Cómo se dibuja el diagrama</h4>
            <ol>
              <li>Componente, interfaz y conector</li>
              <li>Nodo y artefacto</li>
              <li>Cola y broker</li>
              <li>Lista de control del diagrama</li>
              <li>Ejemplo completo con todos los componentes</li>
            </ol>
          </div>
          <div>
            <h4>B15 · Atributos de calidad</h4>
            <ol>
              <li>Qué es un atributo de calidad</li>
              <li>Tabla de atributos y tácticas</li>
              <li>Cómo defender un atributo</li>
              <li>Granularidad gruesa</li>
              <li>Los seis compromisos</li>
            </ol>
          </div>
          <div>
            <h4>Extra</h4>
            <ol>
              <li>Preguntas para autoevaluarme (26)</li>
              <li>Respuestas</li>
            </ol>
          </div>
        </div>

        <h1 class="sec">Sección 1 · Datos: las piezas del modelo</h1>
        <p class="mini"><b>Por qué esta parte va primero:</b> el parcial reparte <b>50 puntos a modelado de datos y
        50 a arquitectura</b>, y se aprueba <b>cada tema por separado</b> con el 60%. No se compensan. Modelado es la
        mitad que más se practica dibujando, así que empieza acá.</p>

        <h2>Entidad y atributo</h2>
        <p><b>Qué es:</b> una <b>entidad</b> es una cosa del mundo real sobre la que necesitás guardar datos; los
        <b>atributos</b> son esos datos. En la base, la entidad termina siendo una <b>tabla</b> y cada atributo una
        <b>columna</b>.</p>
        <p><b>Ejemplo:</b> la ficha de un paciente en un consultorio. El <b>paciente</b> es la entidad: es "una cosa"
        de la que hay muchas y de la que te importa guardar algo. Lo escrito en la ficha —nombre, documento, fecha de
        nacimiento— son los atributos. Cada ficha llenada es <b>una fila</b>; el formulario en blanco es la
        <b>tabla</b>.</p>
        <p><b>Cómo las encontrás en un enunciado:</b></p>
        <ol>
          <li>Subrayás los <b>sustantivos</b>: "cada <b>punto de retiro</b> tiene <b>módulos</b>, cada módulo tiene <b>casilleros</b>".</li>
          <li>Te preguntás de cada uno: <b>¿hay muchos y necesito distinguirlos?</b> Si sí, es entidad.</li>
          <li>Lo que describe a esa cosa y <b>no se repite</b> por sí solo, es atributo: nombre, dirección, coordenadas.</li>
          <li>Si un "atributo" aparece con sus propios datos y se repite entre entidades, <b>era una entidad</b>: "tipo de casillero" con dimensiones y peso máximo no es un texto, es una tabla.</li>
        </ol>
        <p class="mini"><b>La señal más útil:</b> cuando el enunciado dice "<b>de un catálogo</b>", "<b>tomado de una
        lista</b>", "<b>tipo de…</b>" o enumera valores fijos (S, M, L), eso es una <b>entidad catálogo</b>, no un
        campo de texto. En el parcial 2026 hay tres: tipo de ubicación, tipo de casillero y servicios
        complementarios.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en la justificación. "Hago TIPO_CASILLERO entidad porque el
        enunciado dice que es un catálogo y así las dimensiones no se repiten en cada casillero".</p>

        <h2>Clave primaria (PK)</h2>
        <p><b>Qué es:</b> el atributo (o el conjunto de atributos) que <b>identifica de forma única</b> cada fila. No
        se repite nunca y no puede estar vacío.</p>
        <p><b>Ejemplo:</b> el número de documento. En un curso puede haber dos Juan Pérez, dos personas nacidas el
        mismo día, hasta dos con el mismo teléfono por error. Pero el documento <b>es uno solo por persona</b>: si te
        digo el documento, sé exactamente de quién hablo. El nombre no sirve de clave aunque hoy no se repita, porque
        <b>mañana se puede repetir</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Buscás algo que identifique sin ambigüedad. Si existe en el mundo real, se llama <b>clave natural</b>: documento, CUIT, número de serie.</li>
          <li>Si no existe, o si es largo, o si <b>puede cambiar</b>, inventás un número que crece solo: es la <b>clave subrogada</b> (<code>id_casillero</code>).</li>
          <li>El motor crea un <b>índice</b> sobre la clave, así que buscar por ella es rapidísimo.</li>
          <li>Si hace falta más de un atributo para identificar, es una <b>clave compuesta</b>: en una tabla intermedia, la PK suele ser los dos ids juntos.</li>
        </ol>
        <p><b>Pros de la clave subrogada:</b> nunca cambia, así que no hay que propagar el cambio a todas las tablas
        que la referencian <i>(integridad)</i> · es corta y rápida de comparar <i>(performance)</i>.</p>
        <p><b>Contras:</b> no dice nada por sí sola, hay que hacer un join para saber de qué se trata → se mitiga
        dejando igual la clave natural como <b>UNIQUE</b>, que es lo que se espera en el parcial: <code>id_modulo</code>
        como PK y <code>nro_serie</code> UNIQUE NOT NULL.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> siempre que el enunciado diga "<b>único</b>" — "N° de serie único",
        "legajo", "CUIT". Marcás UNIQUE y explicás por qué la PK igual es subrogada.</p>
        <p><b>Ojo, conecta con:</b> el parcial 2026 dice "módulos (<b>N° de serie único</b>…)". Esa palabra está puesta
        a propósito: espera que marques el UNIQUE.</p>

        <h2>Clave foránea (FK)</h2>
        <p><b>Qué es:</b> una columna que <b>apunta</b> a la clave primaria de otra tabla. Es cómo se conectan las
        entidades.</p>
        <p><b>Ejemplo:</b> el número de aula escrito en el horario de una materia. El horario no repite toda la
        descripción del aula —metros, proyector, piso—: escribe <b>"aula 12"</b> y listo. Y la escuela te impide
        escribir "aula 99" si esa aula no existe: eso es la <b>integridad referencial</b>, que el dato apuntado
        exista de verdad.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>La tabla "del lado de los muchos" guarda el <b>id</b> de la tabla "del lado del uno": <code>CASILLERO.id_modulo</code>.</li>
          <li>El motor <b>verifica</b> que ese id exista. Si no existe, rechaza la operación.</li>
          <li>Si la FK es <b>NOT NULL</b>, la relación es obligatoria; si admite NULL, es opcional. Eso es la <b>modalidad</b>.</li>
          <li>También controla el borrado: no te deja borrar un módulo que tiene casilleros, o los borra en cascada, según lo que definas.</li>
        </ol>
        <p class="mini"><b>La regla que se cobra caro:</b> una FK solo funciona <b>dentro de una misma base de
        datos</b>. Si el sistema tiene varios servicios con <b>una base cada uno</b>, entre ellos <b>no puede haber
        FK</b>: se guarda el id como un dato común, sin integridad declarada, y la consistencia pasa a ser
        responsabilidad de la aplicación.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en cada relación que dibujes, y sobre todo cuando el enunciado diga
        "<b>cada servicio con su propia base de datos</b>".</p>
        <p><b>Ojo, conecta con:</b> el parcial 2026 lo pregunta directo: "¿es correcto que las entidades de este
        servicio tengan claves foráneas hacia CASILLERO, TARIFA y DESTINATARIO?". La respuesta es <b>no</b>, porque son
        de otros servicios con otras bases.</p>

        <h2>Relación, cardinalidad y modalidad</h2>
        <p><b>Qué es:</b> la <b>relación</b> es el vínculo entre dos entidades; la <b>cardinalidad</b> dice
        <b>cuántos</b> de cada lado; la <b>modalidad</b> dice si es <b>obligatorio</b> u opcional.</p>
        <p><b>Ejemplo:</b> madres e hijos. Una madre puede tener <b>varios</b> hijos (o ninguno): eso es la
        cardinalidad del lado de la madre. Un hijo tiene <b>exactamente una</b> madre biológica, y la tiene
        <b>sí o sí</b>: eso es cardinalidad 1 y modalidad obligatoria. Son dos preguntas distintas y hay que
        contestar las dos, en los dos sentidos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Te parás en una entidad y preguntás: "<b>una fila de acá, ¿con cuántas de allá se relaciona?</b>" Mínimo y máximo.</li>
          <li>Repetís parado en la otra. <b>Siempre en los dos sentidos</b>: ahí aparecen los errores.</li>
          <li>Si de un lado el máximo es "muchos" y del otro "uno", es <b>1:N</b>: la FK va <b>del lado de los muchos</b>.</li>
          <li>Si de los dos lados es "muchos", es <b>N:M</b> y <b>necesita una tabla intermedia</b> con las dos FK.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Tipo</th><th>Cómo se resuelve</th><th>Ejemplo del parcial 2026</th></tr></thead>
          <tbody>
            <tr><td><b>1:N</b></td><td>FK en el lado "muchos"</td><td>Un módulo tiene muchos casilleros → <code>CASILLERO.id_modulo</code></td></tr>
            <tr><td><b>N:M</b></td><td><b>Tabla intermedia</b> con las dos FK, PK compuesta</td><td>Un punto ofrece varios servicios y un servicio está en varios puntos → <code>PUNTO_SERVICIO</code></td></tr>
            <tr><td><b>1:1</b></td><td>FK con UNIQUE en una de las dos</td><td>Raro; suele significar que eran una sola entidad</td></tr>
            <tr><td><b>Obligatoria (1,N)</b></td><td>FK <b>NOT NULL</b></td><td>"Cada módulo tiene <b>uno o más</b> casilleros"</td></tr>
            <tr><td><b>Opcional (0,N)</b></td><td>FK <b>nullable</b></td><td>Un punto <b>puede</b> tener tarifas propias</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Las frases del enunciado que fijan la cardinalidad:</b> "uno o más" = (1,N) obligatorio ·
        "puede tener" = (0,N) opcional · "varios … y cada … en varios" = N:M, va tabla intermedia · "un historial de"
        = 1:N hacia una entidad nueva.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en cada línea del DER. Si entregás un DER sin cardinalidades, se
        descuenta aunque las entidades estén perfectas.</p>

        <h2>Historial: cuando el enunciado pide "a lo largo del tiempo"</h2>
        <p><b>Qué es:</b> guardar <b>todos</b> los valores que tuvo algo, no solo el actual. Se hace con una entidad
        aparte con <b>desde</b> y <b>hasta</b>.</p>
        <p><b>Ejemplo:</b> el legajo laboral. Tu recibo de sueldo dice tu cargo <b>de hoy</b>. Pero el legajo tiene la
        hoja con todos los cargos que tuviste y entre qué fechas. Si solo guardás el cargo actual, cuando te
        ascienden <b>se borra para siempre</b> que fuiste junior, y ya no podés responder "¿qué cargo tenía en marzo
        de 2023?".</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Creás una entidad hija: <code>ESTADO_CASILLERO (id, id_casillero FK, estado, desde, hasta, motivo)</code>.</li>
          <li>Al cambiar de estado, le ponés <b>hasta</b> a la fila vigente y creás una fila nueva con <b>desde</b> = ahora y <b>hasta</b> = NULL.</li>
          <li>La fila con <b>hasta en NULL</b> es la vigente. Así se sabe el estado de cualquier fecha pasada.</li>
          <li>Opcionalmente dejás también el estado actual en la entidad padre, para no buscar el vigente en cada consulta — eso es una desnormalización por performance, y hay que decirlo.</li>
        </ol>
        <p><b>Pros:</b> podés responder preguntas sobre el pasado y auditar <i>(trazabilidad)</i> · habilita
        estadísticas de uso <i>(analítica)</i>.</p>
        <p><b>Contras:</b> la tabla crece mucho → se mitiga con índices por <code>(id_casillero, desde)</code> y
        archivado de lo viejo · hay que mantener la coherencia de los períodos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> las frases disparadoras son "<b>a lo largo del tiempo</b>",
        "<b>historial de</b>", "<b>debe conocerse el estado que tuvo</b>", "<b>registro de cambios</b>",
        "<b>auditoría</b>". <b>Casi siempre hay uno</b>: en los 24 parciales y finales de la carpeta, 23 piden algún
        historial.</p>
        <p><b>Ojo, conecta con:</b> el parcial 2026 lo pide dos veces en el mismo punto: "historial de
        mantenimientos" y "debe conocerse el estado que tuvo a lo largo del tiempo". Son dos entidades separadas.</p>

        <h2>Vigencia: precios y datos que cambian con el tiempo</h2>
        <p><b>Qué es:</b> un dato que vale <b>entre dos fechas</b>, y que se reemplaza por otro sin borrar el
        anterior.</p>
        <p><b>Ejemplo:</b> la lista de precios de un kiosco. No se borra la lista vieja: se archiva con la fecha
        hasta la que rigió. Así, si alguien reclama por un ticket de hace dos meses, podés verificar qué precio
        <b>regía ese día</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>La entidad lleva <code>vigente_desde</code> y <code>vigente_hasta</code>, donde <b>hasta en NULL</b> significa vigencia abierta.</li>
          <li>Para un precio nuevo, se <b>cierra</b> la fila anterior (hasta = ayer) y se <b>inserta</b> una nueva.</li>
          <li>Consultar "el precio de tal fecha" es buscar la fila cuya vigencia la contiene.</li>
          <li>Si hay valores generales y particulares, el particular <b>prevalece</b>: eso es lógica de la aplicación, no del modelo.</li>
        </ol>
        <p class="mini"><b>Cuidado, que es el error de concepto:</b> la vigencia <b>no alcanza</b> para garantizar un
        comprobante histórico. Si alguien <b>corrige</b> una fila existente en vez de crear una nueva, la vigencia no
        te salva. Para eso hace falta <b>congelar el valor</b> del lado de la operación — ver la sección 3.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>vigencia desde-hasta</b>", "<b>precios que cambian</b>",
        "<b>tarifa general y tarifas propias</b>".</p>
        <p><b>Ojo, conecta con:</b> en el parcial 2026, <code>TARIFA</code> lleva <code>id_punto</code>
        <b>nullable</b>: cuando es NULL es la tarifa general de la red, cuando tiene valor es la del punto. Una sola
        entidad resuelve las dos, y hacer dos entidades distintas es error.</p>

        <h2>Cómo armar un DER en 7 pasos</h2>
        <p><b>Qué es:</b> el método para no quedarte mirando la hoja en blanco los primeros diez minutos.</p>
        <p><b>Ejemplo:</b> armar un mueble con instrucciones. Nadie empieza atornillando: primero separás las piezas,
        después el esqueleto, después los cajones, y las manijas al final. Si empezás por las manijas, lo desarmás
        tres veces.</p>
        <p><b>Los pasos:</b></p>
        <ol>
          <li><b>Subrayá los sustantivos</b> del enunciado y hacé una lista de candidatos a entidad. Dos minutos, sin pensar mucho.</li>
          <li><b>Descartá</b> los que son atributos (no se repiten, no tienen datos propios) y marcá los <b>catálogos</b> ("de un catálogo", "tipo de", listas de valores).</li>
          <li><b>Dibujá el esqueleto</b>: la cadena principal de contenedores. En el parcial 2026 es PUNTO_RETIRO → MODULO → CASILLERO. Esa cadena sale del enunciado casi textual.</li>
          <li><b>Colgá los satélites</b>: horarios, servicios, mantenimientos, tarifas. Y acá aplicás los tres reflejos: <b>"una o más" → entidad aparte</b>, <b>"a lo largo del tiempo" → historial</b>, <b>"de un catálogo" → tabla catálogo</b>.</li>
          <li><b>Poné PK, FK y tipos.</b> PK subrogada, clave natural como UNIQUE, FK del lado de los muchos, NOT NULL donde sea obligatorio, CHECK en los estados.</li>
          <li><b>Marcá cardinalidad y modalidad</b> en las dos puntas de cada línea. Releé el enunciado para cada una.</li>
          <li><b>Escribí supuestos y justificaciones.</b> Una viñeta por decisión, <b>un renglón</b>, y cada una atada a una frase del enunciado.</li>
        </ol>
        <p class="mini"><b>Reparto del tiempo si tenés 50 minutos:</b> 5 leer y subrayar · 10 esqueleto · 15 satélites
        y atributos · 10 claves y cardinalidades · 10 supuestos y justificaciones. <b>Las justificaciones valen
        puntos propios</b>: un DER perfecto sin justificar pierde más que un DER aceptable bien justificado.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> no lo nombrás, lo <b>usás</b>. Es el guion.</p>

        <h2>Cómo justificar una decisión, renglón por renglón</h2>
        <p><b>Qué es:</b> una justificación no explica <b>qué</b> hiciste, explica <b>qué problema evita</b>. "Hago
        tabla historial para mantener registro en el tiempo" dice qué hace la tabla; al corrector le interesa
        <b>por qué la otra opción falla</b>.</p>
        <p><b>Ejemplo:</b> un cerrajero que te cobra por cambiar una cerradura. Si te dice "cambié la cerradura", no
        pagaste por eso: eso lo hace cualquiera. Le pagás por saber <b>qué pasaba si no la cambiaba</b> — que con la
        llave vieja circulando, cualquiera entraba. La explicación que vale plata es siempre sobre el
        <b>problema evitado</b>, nunca sobre la acción en sí.</p>
        <p><b>La fórmula:</b></p>
        <div class="callout key">
          <p style="font-size:1.05em"><b>[Decisión] porque [lo que pide el enunciado]; si no, [qué se rompe].</b></p>
        </div>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Mirá la decisión que tomaste en el DER (una entidad, un campo, un tipo de dato, una PK).</li>
          <li>Preguntate <b>"¿qué pasaría si NO lo hiciera?"</b> Imaginá una operación concreta pasando por tu modelo
          <b>sin</b> esa decisión, y mirá qué fila queda mal.</li>
          <li>Lo que te contestes <b>es</b> la justificación. No hay que inventar nada más.</li>
          <li>Atala a una frase del enunciado, si la hay. Si el enunciado no lo dice explícito, la regla general (1FN,
          3FN, catálogo) también vale como "lo que pide".</li>
        </ol>
        <p class="mini"><b>Por qué cuesta en la práctica, aunque la fórmula sea simple:</b> la parte de "qué se
        rompe" exige <b>simular mentalmente</b> una base de datos funcionando mal — no es memoria, es una pequeña
        corrida mental. Bajo presión de reloj, el instinto es describir ("hago una tabla de...") porque es más
        rápido que simular. Se entrena <b>haciendo la pregunta antes de dibujar</b>, no después: si te preguntás "¿qué
        pasa si no lo hago?" <b>antes</b> de poner la entidad, la entidad sale de esa respuesta y ya no hay nada que
        traducir al final.</p>

        <h3>Los cinco "qué se rompe" que cubren casi todo</h3>
        <p>No hace falta inventar una justificación distinta cada vez. En el 90% de los casos, lo que se rompe es uno
        de estos cinco:</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Si no lo hacés…</th><th>Se dispara con</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><b>Se pierde</b> (falta un historial)</td><td>"a lo largo del tiempo", "debe conocerse el estado que tuvo"</td><td>Una sola columna <code>estado</code> se pisa; al pasar de OCUPADO a LIBRE, el valor viejo desaparece para siempre.</td></tr>
            <tr><td><b>Se repite y puede quedar distinto</b> (falta normalizar)</td><td>Columnas con el mismo prefijo, datos de un tercero repetidos</td><td><code>razon_social_remitente</code> en cada depósito: corregís uno y quedan 14 con el dato viejo.</td></tr>
            <tr><td><b>No se puede representar</b> (falta una entidad o tabla intermedia)</td><td>"uno o más", "varios × varios"</td><td>Con una sola columna <code>franja</code>, un punto con dos franjas el mismo día no entra.</td></tr>
            <tr><td><b>Se recalcula mal</b> (falta un snapshot)</td><td>"tal como se le informó", "auditable años después"</td><td>El comprobante referencia la tarifa por id; si la tarifa se corrige, el comprobante viejo cambia solo.</td></tr>
            <tr><td><b>No se puede agregar sin tocar el esquema</b> (debería ser catálogo)</td><td>"de un catálogo", "tipo de"</td><td>Si el tipo de casillero es texto libre, agregar "XL" implica buscar y validar en código; como catálogo, es una fila nueva.</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>El atajo mental:</b> cuando te trabes, no pienses "¿cómo justifico esto?" — pensá
        "¿cuál de estos cinco verbos aplica acá?". Pasás de inventar una explicación desde cero a elegir de una lista
        de cinco.</p>

        <h3>Ejemplos resueltos con la fórmula (sobre PaqueRed)</h3>
        <ul>
          <li><b>HISTORIAL_ESTADO_CASILLERO con desde/hasta</b> — el enunciado pide el estado a lo largo del tiempo; una sola columna <code>estado</code> se sobrescribe y <b>se pierde</b> la historia.</li>
          <li><b>TARIFA con <code>id_punto</code> nullable</b> — así <code>NULL</code> representa la tarifa general sin que haga falta una tabla aparte; si no, habría que <b>repetir</b> toda la lógica de franjas y precios en dos entidades distintas.</li>
          <li><b>La tarifa del punto prevalece sobre la general</b> (se busca primero por punto y, si no hay, la de <code>NULL</code>) — así cada punto puede tener precio propio sin <b>duplicar</b> la tarifa general entera.</li>
          <li><b>Precio solo en TARIFA</b>, no también en CASILLERO ni en PUNTO_RETIRO — si estuviera en más de un lugar, al cambiarlo habría que actualizar varios y <b>podrían quedar distintos</b>.</li>
          <li><b>FRANJA_ACCESO con una fila por franja</b> — un día puede tener varias franjas; con columnas fijas (<code>franja1</code>, <code>franja2</code>) se <b>limita la cantidad</b> y además <b>no se puede representar</b> una cuarta franja sin tocar el esquema.</li>
          <li><b>SERVICIO_COMPLEMENTARIO como catálogo + tabla intermedia</b> — es N:M (un servicio está en muchos puntos); sin la tabla intermedia, <b>no se puede representar</b> la relación.</li>
          <li><b>MODULO con PK subrogada y N° de serie UNIQUE</b> — si el número de serie se corrige, con PK subrogada no hay que <b>propagar</b> el cambio a todas las FK que lo referencian.</li>
          <li><b>TIPO_CASILLERO como catálogo</b> — las dimensiones y el peso máximo se escriben una vez por tipo; si no, se <b>repiten</b> en cada casillero y pueden quedar distintos.</li>
          <li><b>Importes en DECIMAL, nunca FLOAT</b> — FLOAT redondea en binario y <b>genera diferencias</b> de centavos que no deberían existir en dinero.</li>
          <li><b>vigente_hasta nullable</b> — <code>NULL</code> indica que la tarifa sigue vigente, sin <b>inventar</b> una fecha de fin falsa que después hay que mantener.</li>
        </ul>

        <h3>Las frases que funcionan (y las que nunca tenés que escribir)</h3>
        <p>Cuando no sepas cómo arrancar la oración, usá alguna de estas:</p>
        <ul>
          <li>"…si no, <b>se pierde / se repite / se sobrescribe</b>…"</li>
          <li>"…evita que <b>el mismo dato quede en dos lugares distintos</b>."</li>
          <li>"…permite <b>agregar valores nuevos sin modificar el esquema</b>."</li>
          <li>"…el enunciado pide [frase], y [la alternativa] <b>no lo cumple porque</b>…"</li>
        </ul>
        <p class="mini">Y las que <b>nunca</b> tenés que escribir, porque no explican nada: <b>"porque sí"</b>,
        <b>"es lo lógico"</b>, <b>"es obvio"</b>, <b>"porque lo entendí así"</b>. Son justo las que la cátedra marca
        como lo que resta puntos — ver la sección "Qué resta puntos" del parcial resuelto.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en <b>cada</b> viñeta de justificación, siempre un renglón. Y
        acordate: una justificación completa <b>es</b> el renglón — no hace falta más, y escribir de más no suma.</p>

        <h1 class="sec">Sección 2 · Las formas normales</h1>
        <p class="mini"><b>Para qué sirven:</b> son tres reglas que evitan guardar el mismo dato en dos lugares. Si el
        dato está dos veces, tarde o temprano <b>queda distinto</b> en cada lugar, y ahí ya no sabés cuál es el
        verdadero. Normalizar es poner cada dato <b>en un solo lugar</b>.</p>

        <h2>El problema que vienen a resolver: la redundancia</h2>
        <p><b>Qué es:</b> tener el mismo dato repetido en muchas filas. Suena inofensivo y es la causa de casi todos
        los errores de datos.</p>
        <p><b>Ejemplo:</b> una agenda de papel donde anotás, en cada reunión, el nombre y el teléfono del cliente.
        Veinte reuniones con Pérez = veinte veces el teléfono de Pérez. Pérez cambia de número y vos corregís
        <b>catorce</b>: quedan seis con el viejo. Ahora la agenda <b>te miente</b> y no hay forma de saber cuál vale.
        Lo correcto es tener <b>una hoja de clientes</b> con el teléfono una sola vez, y en la reunión anotar
        <b>"cliente: Pérez"</b>.</p>
        <p><b>Los tres problemas, con su nombre técnico:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Anomalía</th><th>Qué pasa</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><b>De modificación</b></td><td>Cambiás en un lugar y no en los otros → datos contradictorios</td><td>El teléfono corregido en 14 de 20 filas</td></tr>
            <tr><td><b>De inserción</b></td><td>No podés dar de alta algo porque te falta otro dato</td><td>No podés cargar un cliente nuevo hasta que tenga una reunión</td></tr>
            <tr><td><b>De borrado</b></td><td>Borrás una cosa y <b>perdés sin querer</b> otra</td><td>Borrás la última reunión de Pérez y desaparece su teléfono</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> al justificar por qué hiciste una entidad aparte. "Separo COMERCIO
        porque si no, la razón social se repite en cada depósito y una corrección deja filas contradictorias
        (anomalía de modificación)".</p>

        <h2>Primera forma normal (1FN)</h2>
        <p><b>Qué es:</b> cada celda guarda <b>un solo valor</b>, y no hay columnas que sean la misma cosa repetida
        con un número pegado.</p>
        <p><b>Ejemplo:</b> el casillero de "teléfono" en un formulario de papel. Si escribís
        <b>"11-5555-1234 / 11-4444-9876"</b> en el mismo renglón, cuando quieras buscar quién tiene el 4444 vas a
        tener que leer renglón por renglón partiendo textos: el dato <b>no es atómico</b>. Lo correcto son dos
        renglones de teléfono, o una hoja aparte de teléfonos.</p>
        <p><b>Las dos formas de violarla:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Violación</th><th>Cómo se ve</th><th>Cómo se arregla</th></tr></thead>
          <tbody>
            <tr><td><b>Valor múltiple en una celda</b></td><td><code>telefonos: "11-5555, 11-4444"</code> · <code>servicios: "24h, vigilancia"</code></td><td>Entidad aparte (1:N) o tabla intermedia (N:M)</td></tr>
            <tr><td><b>Grupo repetitivo</b> (columnas numeradas)</td><td><code>telefono1, telefono2, telefono3</code> · <code>cobro_intento1_fecha, cobro_intento2_fecha…</code></td><td>Entidad hija con una fila por ocurrencia</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>La duda típica, aclarada:</b> ¿<code>nombre_completo = "Juan Pérez"</code> viola 1FN?
        <b>Depende de si al negocio le importa separarlos.</b> "Atómico" significa <b>indivisible para este
        dominio</b>, no indivisible en el universo. Si el sistema necesita ordenar por apellido o saludar por el
        nombre, entonces son dos datos metidos en uno y conviene separarlos. Si nunca se usan por separado, como el
        nombre de una calle, es atómico así. <b>Lo mismo con latitud y longitud:</b> son dos atributos distintos y van
        en dos columnas; meterlos en un texto <code>"-34.6,-58.4"</code> sí es violación, no porque sean "dos datos
        mezclados" en abstracto, sino porque el sistema necesita usarlos por separado para calcular distancias.</p>
        <p class="mini"><b>Y el criterio que resuelve la discusión:</b> si alguna vez vas a necesitar <b>buscar,
        ordenar o filtrar</b> por una parte del valor, esa parte tiene que ser su propia columna.</p>
        <p><b>Cómo lo detectás en un DER dado:</b> buscá <b>columnas con número al final</b> y columnas en plural
        (<code>telefonos</code>, <code>servicios</code>). Es lo primero que hay que mirar, porque <b>si no cumple 1FN
        no cumple ninguna</b>.</p>
        <p><b>Ojo, conecta con:</b> en el parcial 2026, <code>DEPOSITO</code> tiene
        <code>cobro_intento1_fecha</code>, <code>cobro_intento2_fecha</code> y <code>cobro_intento3_fecha</code> con
        sus resultados. Es un grupo repetitivo de libro, puesto a propósito, y la mitad del curso lo pasa por alto
        porque se queda mirando solo la 3FN.</p>

        <h2>Segunda forma normal (2FN)</h2>
        <p><b>Qué es:</b> cumple 1FN <b>y además</b>, si la clave está formada por varios atributos, cada dato no
        clave depende de <b>la clave entera</b> y no de una parte.</p>
        <p><b>Ejemplo:</b> una planilla de notas con clave <b>(alumno, materia)</b>. La <b>nota</b> depende de los
        dos: cambiás cualquiera y la nota es otra, perfecto. Pero si también anotás el <b>teléfono del alumno</b>, ese
        dato depende <b>solo del alumno</b>: no cambia según la materia. Resultado: el teléfono se repite en cada
        materia que curse y volvés a tener el problema de Pérez. El teléfono tiene que estar en la hoja de alumnos.</p>
        <p><b>Cómo lo detectás en un DER dado:</b></p>
        <ol>
          <li>Mirá <b>solo</b> las tablas con <b>clave compuesta</b>. Si la PK es un id simple, <b>2FN se cumple
          automáticamente</b> y no hay nada que revisar.</li>
          <li>Para cada columna no clave, preguntá: "¿necesito <b>las dos</b> partes de la clave para saber su valor?"</li>
          <li>Si con una sola parte alcanza, hay <b>dependencia parcial</b> → viola 2FN.</li>
          <li>Se arregla moviendo esa columna a la tabla de la parte de la que depende.</li>
        </ol>
        <p class="mini"><b>Por qué casi nunca aparece:</b> como hoy se usan claves subrogadas (<code>id_algo</code>
        simple), la mayoría de las tablas cumplen 2FN sin esfuerzo. Donde sí hay que mirar es en las
        <b>tablas intermedias</b> de las relaciones N:M, que son las que tienen clave compuesta.</p>
        <p><b>Cómo lo decís en el parcial:</b> "cumple 2FN porque la clave es simple, de modo que no puede haber
        dependencias parciales". Esa sola oración muestra que entendés la regla y no la recitaste.</p>

        <h2>Tercera forma normal (3FN)</h2>
        <p><b>Qué es:</b> cumple 2FN <b>y además</b> ningún dato no clave depende de <b>otro dato no clave</b>. A eso
        se le dice <b>dependencia transitiva</b>.</p>
        <p><b>Ejemplo:</b> una lista de empleados donde anotás <b>legajo, nombre, código de sucursal y dirección de la
        sucursal</b>. El nombre depende del legajo: bien. Pero la <b>dirección de la sucursal</b> no depende del
        legajo: depende del <b>código de sucursal</b>, que tampoco es la clave. Entonces la dirección de la sucursal
        se repite en cada empleado de esa sucursal, y el día que se mudan hay que corregirla en doscientas filas. La
        cadena es <b>legajo → sucursal → dirección</b>: el dato cuelga de un intermediario.</p>
        <p><b>Cómo lo detectás en un DER dado (el método que uso en el parcial):</b></p>
        <ol>
          <li>Hacé la lista de columnas no clave de la tabla.</li>
          <li>Para cada par, preguntá: "<b>si conozco A, ¿ya sé B?</b>" Si conociendo <code>cuit</code> ya sabés la <code>razon_social</code>, la respuesta es sí.</li>
          <li>Si encontrás un sí, y <b>A no es la clave</b>, eso es una dependencia transitiva: <b>viola 3FN</b>.</li>
          <li>Se arregla sacando A y sus dependientes a una <b>entidad nueva</b>, y dejando en la original <b>solo la FK</b>.</li>
        </ol>
        <p class="mini"><b>El patrón que más aparece, de lejos:</b> un conjunto de columnas con <b>el mismo prefijo o
        sufijo</b>. <code>cuit_remitente</code>, <code>razon_social_remitente</code>, <code>rubro_remitente</code>:
        tres columnas que hablan de <b>la misma cosa</b> y que claramente dependen entre sí. Siempre que veas tres o
        cuatro columnas con el mismo apellido, <b>ahí está la entidad que falta</b>.</p>
        <p><b>Cómo responder cuando NO se cumple (plantilla de dos renglones):</b></p>
        <div class="callout key">
          <p>"<b>No.</b> <code>[columna B]</code> depende de <code>[columna A]</code>, que no es clave
          — <b>dependencia transitiva</b>. Esto genera redundancia y anomalías de modificación. <b>Se corrige</b>
          creando la entidad <code>[NOMBRE]</code> con <code>[A]</code> como clave y dejando en la tabla original
          únicamente la FK."</p>
        </div>
        <p><b>Cómo responder cuando SÍ se cumple:</b> "<b>Sí.</b> Todos los atributos no clave dependen únicamente de
        la clave primaria y no hay dependencias entre atributos no clave." Y si querés asegurar el punto, nombrá un
        par que <b>parezca</b> dependencia y explicá por qué no lo es.</p>
        <p><b>Ojo, conecta con:</b> en el parcial 2026 la respuesta es <b>no</b>, por <b>dos</b> motivos distintos:
        la dependencia transitiva del comercio remitente <b>y</b> el grupo repetitivo de los tres intentos de cobro.
        Dar los dos es lo que separa el 5 sobre 5 del 2,5.</p>

        <h2>Cómo auditar un DER que te dan hecho</h2>
        <p><b>Qué es:</b> el procedimiento para el punto típico "le damos un DER y usted dice si cumple".</p>
        <p><b>Ejemplo:</b> revisar un contrato antes de firmarlo. No lo leés de corrido: vas derecho a las cláusulas
        donde siempre está la trampa — plazos, multas, renovación automática. Con un DER es igual: hay cuatro lugares
        donde está el error el 90% de las veces.</p>
        <p><b>El recorrido, en este orden:</b></p>
        <ol>
          <li><b>Columnas numeradas</b> (<code>algo1</code>, <code>algo2</code>, <code>algo3</code>) o en plural → grupo repetitivo → <b>viola 1FN</b>. Mirá esto primero: si falla, todo lo demás falla.</li>
          <li><b>Columnas con el mismo prefijo</b> (<code>cuit_x</code>, <code>razon_social_x</code>, <code>rubro_x</code>) → entidad escondida → <b>viola 3FN</b>.</li>
          <li><b>Totales y montos calculados</b> (<code>importe_total</code>, <code>cantidad_de</code>) → pueden ser legítimos si son un snapshot o una desnormalización declarada, pero hay que <b>nombrarlos y justificarlos</b>.</li>
          <li><b>Claves compuestas</b> → revisá dependencias parciales (2FN). Si no hay claves compuestas, decilo y seguí.</li>
          <li><b>FK que cruzan a otro servicio</b> → inválidas si cada servicio tiene su base.</li>
        </ol>
        <p class="mini"><b>Y la regla de oro de la redacción:</b> te piden "Sí o No y justifique en 1 o 2 renglones".
        Contestá <b>primero</b> la palabra —Sí o No, en mayúsculas si hace falta— y <b>después</b> la justificación.
        El corrector busca la palabra. Y si hay dos problemas, mencioná los dos aunque sea apretado.</p>

        <h1 class="sec">Sección 3 · Desnormalización</h1>

        <h2>Qué es desnormalizar</h2>
        <p><b>Qué es:</b> romper una regla de normalización <b>a propósito</b>, duplicando un dato, porque la ventaja
        que ganás vale más que el riesgo. No es un error: es una <b>decisión</b>, y por eso hay que justificarla.</p>
        <p><b>Ejemplo:</b> anotar el teléfono del médico en la puerta de la heladera además de tenerlo en la agenda.
        Está repetido —y sí, el día que cambie vas a tener que corregir en dos lados— pero en una urgencia no querés
        buscar la agenda. Lo repetís <b>sabiendo</b> lo que arriesgás. Lo que distingue esto de un error es que fue
        deliberado y que tenés un plan para cuando cambie.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Partís de un modelo <b>normalizado</b>. Siempre: primero normalizás, después decidís qué romper.</li>
          <li>Detectás un problema concreto y medido: una consulta que hace seis joins y tarda, o un valor histórico que se te cambia solo.</li>
          <li>Duplicás el dato donde lo necesitás.</li>
          <li><b>Declarás cómo se mantiene</b>: o se sincroniza (trigger, recálculo, evento) o es inmutable y nunca se toca. Sin esto, es un error.</li>
        </ol>
        <p class="mini"><b>La frase que se espera en el parcial:</b> "<b>normalizo por defecto y desnormalizo por
        excepción, justificando el caso</b>". Nunca propongas desnormalizar sin nombrar el costo.</p>

        <h2>Desnormalización por performance</h2>
        <p><b>Qué es:</b> duplicar un dato o guardar un total ya calculado para que una consulta frecuente no tenga
        que recorrer y cruzar tablas cada vez.</p>
        <p><b>Ejemplo:</b> el cartel con el total en la puerta de un depósito. El total verdadero es contar todas las
        cajas, pero contarlas cada vez que alguien pregunta es absurdo si preguntan cien veces por día. Entonces hay
        un pizarrón con el número y <b>se actualiza en cada entrada y salida</b>. El riesgo es obvio: si alguien mueve
        una caja y no toca el pizarrón, el cartel <b>miente</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Identificás la consulta cara: "mostrar los 800 puntos con la cantidad de casilleros libres" obliga a contar casilleros en cada carga del mapa.</li>
          <li>Agregás la columna calculada: <code>cantidad_casilleros_libres</code> en PUNTO_RETIRO.</li>
          <li>Definís <b>cómo se mantiene sincronizada</b>: un disparador al cambiar el estado de un casillero, un evento, o un recálculo periódico.</li>
          <li>Definís qué hacer si se desincroniza: un proceso de reconciliación que la recalcula de cero.</li>
        </ol>
        <p><b>Pros:</b> la consulta deja de cruzar tablas y responde al instante <i>(performance)</i> · baja la carga
        de la base en los picos <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> <b>la copia se puede desfasar</b> de la realidad <i>(consistencia)</i> → se mitiga con el
        mecanismo de sincronización declarado y una reconciliación periódica · cada escritura ahora hace más trabajo
        <i>(performance de escritura)</i> → se acepta porque se lee mucho más de lo que se escribe.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>consulta que se repite mucho</b>", "<b>listado con totales</b>",
        "<b>reporte que demora</b>", "<b>el tablero tarda</b>". Y <b>antes</b> de desnormalizar, nombrá las opciones
        más baratas: <b>índice</b>, <b>caché</b> y <b>réplica de lectura</b>. Desnormalizar es el último recurso,
        porque es el único que te cambia el modelo.</p>

        <h2>Desnormalización por consistencia (el snapshot)</h2>
        <p><b>Qué es:</b> copiar un dato en el momento de una operación para que <b>quede congelado</b>, aunque el
        original cambie después. Es lo contrario de la anterior: acá la copia <b>nunca</b> se sincroniza.</p>
        <p><b>Ejemplo:</b> el ticket del supermercado. Dice "yerba $2.300". Mañana la yerba sale $2.800 y el ticket
        <b>sigue diciendo $2.300</b>, porque es el comprobante de lo que pagaste <b>ese día</b>. Si el ticket
        consultara el precio actual, la contabilidad del negocio sería una ficción y no podrías reclamar nada. El
        ticket <b>no es una ventana al presente: es una foto del pasado</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>En el momento de la operación, leés el valor vigente: precio, nombre, dirección, alícuota.</li>
          <li>Lo <b>copiás</b> en la fila de la operación, en columnas propias: <code>precio_hora_aplicado</code>, <code>nombre_destinatario_emision</code>.</li>
          <li>El comprobante se arma <b>leyendo esas columnas</b>, sin volver nunca a la tabla original.</li>
          <li>La FK al original se conserva solo para <b>trazabilidad</b> (saber cuál se usó), no para calcular.</li>
        </ol>
        <p class="mini"><b>La diferencia con la de performance, que es exactamente lo que preguntan:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>Por performance</th><th>Por consistencia</th></tr></thead>
          <tbody>
            <tr><td>Para qué</td><td>Que una consulta sea rápida</td><td>Que un dato histórico sea <b>fiel</b></td></tr>
            <tr><td>La copia…</td><td><b>Debe</b> mantenerse sincronizada</td><td><b>Jamás</b> debe actualizarse</td></tr>
            <tr><td>Si se desincroniza</td><td>Es un <b>error</b>, hay que reconciliar</td><td>Es <b>lo correcto</b>: tiene que diferir del actual</td></tr>
            <tr><td>Ejemplo</td><td>Total de casilleros libres en el punto</td><td>Precio y nombre congelados en la factura</td></tr>
            <tr><td>Disparador en el enunciado</td><td>"la consulta demora", "alto volumen"</td><td>"<b>tal como se le informó</b>", "<b>auditable años después</b>", "comprobante"</td></tr>
          </tbody>
        </table></div>
        <p><b>Pros:</b> el comprobante es fiel y auditable para siempre <i>(integridad histórica, trazabilidad)</i> ·
        de paso evita un join al emitirlo <i>(performance)</i>, aunque no sea el motivo.</p>
        <p><b>Contras:</b> ocupa más espacio y el dato "viejo" puede confundir a quien lee la tabla sin contexto →
        se mitiga nombrando bien las columnas (<code>_aplicado</code>, <code>_emision</code>) y documentando que son
        inmutables.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> las frases son "<b>tal como se le informó</b>", "<b>debe poder
        auditarse</b>", "<b>reimprimir el comprobante</b>", "<b>incluso años después</b>", "<b>el precio del momento de
        la compra</b>".</p>
        <p><b>Ojo, conecta con:</b> es el punto 3 del parcial 2026, 10 puntos enteros: corrigen una tarifa
        <b>manteniendo su identificación</b> y el comprobante de un retiro pasado cambia de $400 a $480. La respuesta
        es agregar el snapshot en DEPOSITO, y la clasificación es <b>por consistencia</b>.</p>

        <h1 class="sec">Sección 4 · Guardar objetos: ORM y NoSQL</h1>

        <h2>Persistencia</h2>
        <p><b>Qué es:</b> que los datos <b>sobrevivan</b> a que el programa se apague. Mientras el programa corre, los
        datos están en memoria; apagás y se evaporan. Persistir es pasarlos a algo que queda.</p>
        <p><b>Ejemplo:</b> lo que tenés en la cabeza versus lo anotado en un cuaderno. Mientras estás despierto
        recordás la lista de compras; dormís y se te olvida la mitad. El cuaderno es la persistencia: más lento de
        escribir y de leer, pero <b>sigue ahí mañana</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El programa trabaja con <b>objetos</b> en memoria: un <code>Casillero</code> con sus atributos y sus métodos.</li>
          <li>Para guardarlo, traduce ese objeto a <b>filas y columnas</b> y manda una sentencia SQL.</li>
          <li>Para recuperarlo, hace la consulta, recibe filas y <b>reconstruye</b> el objeto.</li>
          <li>Esa traducción de ida y vuelta es trabajo repetitivo y aburrido, y es lo que automatiza el ORM.</li>
        </ol>
        <p class="mini"><b>El término que te puede aparecer:</b> <b>DAO</b> (<i>Data Access Object</i>) es la clase
        que concentra el acceso a datos de una entidad: <code>CasilleroDAO</code> con <code>buscarPorId</code>,
        <code>guardar</code>, <code>borrar</code>. Sirve para que el resto del programa <b>no sepa</b> si atrás hay
        SQL, un archivo o una API: si cambiás el motor, tocás solo el DAO.</p>

        <h2>Qué se persiste y qué no</h2>
        <p><b>Qué es:</b> decidir cuáles de los objetos de tu modelo de dominio <b>van a la base</b> y cuáles viven
        solo en memoria mientras el programa corre.</p>
        <p><b>Ejemplo:</b> mudarte de casa. No llevás todo: llevás los muebles y la ropa (<b>lo que necesitás
        recuperar</b>), tirás el ticket del supermercado de ayer (<b>se puede volver a calcular o ya no sirve</b>), y
        la lista de qué caja va en qué camión la usás ese día y la tirás (<b>existe solo durante la operación</b>).
        Guardar todo no es prolijo: es acumular.</p>
        <p><b>La regla:</b> se persiste lo que hay que <b>recuperar después de apagar</b>, y lo que hay que poder
        <b>auditar</b>. No se persiste lo que se puede <b>recalcular</b> ni lo que solo existe <b>durante</b> una
        operación.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Se persiste</th><th>No se persiste</th></tr></thead>
          <tbody>
            <tr><td><b>Entidades</b>: tienen identidad y un ciclo de vida propio (Vuelo, Dron, Base)</td><td><b>Objetos de servicio sin estado</b>: calculadoras, validadores, estrategias — son <b>comportamiento</b>, no datos</td></tr>
            <tr><td><b>Value objects</b>, pero <b>embebidos</b> en su entidad (Dirección como columnas del punto)</td><td><b>Derivados recalculables</b>: la edad si tenés la fecha de nacimiento, el subtotal si tenés las líneas</td></tr>
            <tr><td><b>Historiales y estados en el tiempo</b>: el enunciado los pide explícitamente</td><td><b>Objetos de transporte</b> (DTO) y resultados intermedios de una operación</td></tr>
            <tr><td><b>Snapshots</b> de valores que tienen que quedar congelados (el precio aplicado)</td><td><b>Datos cacheables</b>: viven en Redis, con TTL, no en la base</td></tr>
            <tr><td><b>Lo que exige una norma o una auditoría</b>, aunque nunca se consulte</td><td><b>Lo que es dueño otro servicio</b>: se guarda el id, no la copia entera</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Las tres excepciones que conviene nombrar</b>, porque muestran criterio: (1) un derivado
        <b>sí</b> se persiste cuando recalcularlo es caro y se consulta mucho — y entonces es una
        <b>desnormalización por performance</b>, que hay que declarar; (2) un derivado <b>sí</b> se persiste cuando
        su valor histórico debe quedar fijo — y entonces es una <b>desnormalización por consistencia</b>; (3) la
        <b>jerarquía de clases</b> no se persiste tal cual: se mapea con una de las tres estrategias de herencia.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>es una pregunta fija del final.</b> La consigna de Persistencia
        pide justificar tres cosas, siempre las mismas: <b>qué elementos del modelo es necesario persistir</b>, <b>cómo
        resolvió los impedance mismatches</b> y <b>qué estructuras desnormalizó</b>. Esta es la primera.</p>

        <h2>ORM</h2>
        <p><b>Qué es:</b> una herramienta que traduce sola entre los <b>objetos</b> de tu programa y las <b>tablas</b>
        de la base. ORM es <i>object-relational mapping</i>: mapeo entre objetos y relacional. En Java, el más común
        es <b>Hibernate</b>.</p>
        <p><b>Ejemplo:</b> un traductor simultáneo en una reunión. Vos hablás en español y el otro en inglés; ninguno
        de los dos aprende el idioma del otro, el traductor se encarga. Vos seguís pensando en objetos, la base sigue
        guardando filas, y nadie cambia de forma de pensar. Como todo traductor, es comodísimo, pero <b>si no sabés
        nada del otro idioma no te das cuenta cuando traduce mal</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Anotás la clase indicando a qué tabla corresponde y qué columna es cada atributo.</li>
          <li>Escribís <code>repositorio.guardar(casillero)</code> y el ORM <b>genera el INSERT o el UPDATE</b> solo.</li>
          <li>Al leer, hace el SELECT, recibe las filas y <b>arma los objetos</b> con sus relaciones.</li>
          <li>Mantiene en memoria qué objetos están "sucios" (modificados) y los graba al cerrar la transacción.</li>
        </ol>
        <p><b>Pros:</b> te ahorra montañas de código repetitivo <i>(productividad, mantenibilidad)</i> · como genera
        <b>consultas con parámetros</b>, te protege de <b>inyección SQL</b> casi gratis <i>(seguridad)</i> · si
        cambiás de motor, buena parte del código sigue sirviendo <i>(portabilidad)</i>.</p>
        <p><b>Contras:</b> el <b>problema N+1</b>: pedís una lista de 100 módulos y, al tocar los casilleros de cada
        uno, el ORM dispara 1 consulta + 100 más sin que lo pidas → se mitiga trayendo las relaciones de una sola vez
        · oculta lo que pasa abajo, así que es fácil escribir algo lentísimo sin notarlo → se mitiga mirando el SQL
        generado · en consultas muy complejas conviene escribir SQL a mano.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>persistencia de objetos</b>", "<b>capa de acceso a datos</b>",
        "<b>mapear la herencia</b>".</p>

        <h2>Impedance mismatch (el desencuentro objeto-relacional)</h2>
        <p><b>Qué es:</b> el nombre del hecho de que los <b>objetos</b> y las <b>tablas</b> son dos formas de pensar
        distintas, y por eso la traducción nunca es perfecta. "Impedance mismatch" se traduce más o menos como
        <b>desadaptación</b>: dos cosas que no encajan del todo.</p>
        <p><b>Ejemplo:</b> traducir un chiste de un idioma a otro. Las palabras se traducen todas, pero el chiste
        <b>pierde la gracia</b>, porque dependía de un doble sentido que en el otro idioma no existe. No es culpa del
        traductor: es que los dos idiomas <b>no tienen las mismas piezas</b>. Con objetos y tablas pasa igual: los
        objetos tienen herencia e identidad propia; las tablas tienen filas, columnas y claves. No son las mismas
        piezas.</p>
        <p><b>Los cuatro desencuentros, que es lo que hay que saber enumerar:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Choque</th><th>En objetos</th><th>En tablas</th><th>Cómo se resuelve</th></tr></thead>
          <tbody>
            <tr><td><b>Identidad</b></td><td>Dos objetos son el mismo si ocupan <b>el mismo lugar en memoria</b></td><td>Dos filas son la misma si tienen <b>la misma clave primaria</b></td><td>El ORM lleva un registro de qué objeto corresponde a qué clave, para no armar dos copias del mismo</td></tr>
            <tr><td><b>Herencia</b></td><td>Existe: <code>CasilleroRefrigerado</code> <b>es un</b> <code>Casillero</code></td><td><b>No existe</b>: una tabla no hereda de otra</td><td>Tres estrategias de mapeo (abajo)</td></tr>
            <tr><td><b>Asociaciones</b></td><td>Un objeto <b>apunta</b> a otro, y la flecha puede ir en un solo sentido</td><td>La FK es <b>simétrica</b>: desde cualquiera de las dos se llega a la otra</td><td>Se declara la dirección en el mapeo; las N:M necesitan tabla intermedia que en objetos no existe</td></tr>
            <tr><td><b>Tipos y estructura</b></td><td>Listas, mapas, objetos adentro de objetos, enumerados</td><td>Valores planos en columnas</td><td>Se aplanan en columnas o se sacan a tablas hijas</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Y el quinto, que suma si lo nombrás:</b> la <b>granularidad</b>. En objetos es natural
        tener una clase <code>Direccion</code> chiquita dentro de <code>PuntoRetiro</code>; en la base no vale la pena
        una tabla de dos columnas, así que se <b>embebe</b> como columnas del punto. Esa es la decisión que en el DER
        del parcial justificás con "dirección embebida porque no se comparte ni se consulta por sí sola".</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando pregunten por ORM, por mapeo de herencia, o por qué el
        modelo de objetos y el de datos no son idénticos.</p>

        <h2>Herencia en Hibernate: las tres estrategias</h2>
        <p><b>Qué es:</b> las tres formas de guardar en tablas algo que en objetos es "A <b>es un</b> B".</p>
        <p><b>Ejemplo:</b> archivar fichas de empleados cuando hay administrativos y técnicos, que comparten datos
        (nombre, legajo) y tienen datos propios (el técnico tiene especialidad, el administrativo tiene área). Tres
        maneras de archivar:</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Estrategia</th><th>Cómo archivás</th><th>Pros</th><th>Contras</th></tr></thead>
          <tbody>
            <tr><td><b>Tabla única</b><br/>(single table)</td><td><b>Un</b> solo cajón con fichas que tienen <b>todos</b> los casilleros, y un campo "tipo". Los que no aplican quedan en blanco.</td><td>Rapidísima: nunca hace join. Simple.</td><td><b>Muchos NULL</b>; no podés poner NOT NULL en los campos propios de un subtipo.</td></tr>
            <tr><td><b>Tabla por clase concreta</b></td><td><b>Un cajón por tipo</b>, cada ficha completa y autónoma. No hay cajón de "empleado".</td><td>Sin NULL, sin joins para leer un tipo.</td><td>Las <b>columnas comunes se repiten</b> en cada tabla; listar todos los empleados exige unir todas.</td></tr>
            <tr><td><b>Tabla por subclase</b><br/>(joined)</td><td>Un cajón <b>común</b> con lo compartido y un cajón por tipo con lo propio, unidos por el mismo número de ficha.</td><td>El más <b>normalizado</b>, sin NULL ni repetición.</td><td><b>Join en cada lectura</b>: la más lenta.</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Cómo elegir, que es lo que se pregunta:</b> pocos atributos propios y <b>prioridad a la
        performance</b> → <b>tabla única</b>. Subtipos con muchos atributos propios y <b>prioridad a la integridad</b>
        (querés NOT NULL de verdad) → <b>tabla por subclase</b>. Subtipos que casi no comparten nada y nunca se
        consultan juntos → <b>tabla por clase concreta</b>. Siempre con el trade-off dicho: <b>velocidad contra
        integridad</b>.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado tenga jerarquías: "tipos de usuario", "clientes
        particulares y empresas", "casilleros comunes y refrigerados".</p>

        <h2>SQL vs. NoSQL</h2>
        <p><b>Qué es:</b> <b>SQL</b> (o relacional) guarda en tablas con esquema fijo y relaciones; <b>NoSQL</b>
        agrupa varias familias de bases que renuncian a parte de eso a cambio de flexibilidad o escala.</p>
        <p><b>Ejemplo:</b> un archivo de oficina con <b>carpetas colgantes rotuladas</b> versus un <b>cajón de
        cajas</b>. El archivo con carpetas obliga a que todo tenga el mismo formato, y por eso podés cruzar
        información y confiar en que está completa. El cajón de cajas acepta lo que le tires, cada caja con lo suyo:
        guardás más rápido y cabe cualquier cosa, pero nadie te garantiza que estén todas completas ni es fácil
        cruzarlas.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>SQL / relacional</th><th>NoSQL</th></tr></thead>
          <tbody>
            <tr><td><b>Esquema</b></td><td>Fijo y declarado: el motor rechaza lo que no encaja</td><td>Flexible: cada registro puede tener campos distintos</td></tr>
            <tr><td><b>Relaciones</b></td><td>FK con integridad garantizada, joins</td><td>Sin FK; se duplica o se resuelve en la aplicación</td></tr>
            <tr><td><b>Transacciones</b></td><td><b>ACID</b>: o pasa todo o no pasa nada</td><td>Normalmente <b>consistencia eventual</b></td></tr>
            <tr><td><b>Escala</b></td><td>Más fácil vertical; horizontal es difícil</td><td>Pensada para <b>escalar horizontal</b></td></tr>
            <tr><td><b>Fuerte en</b></td><td>Dinero, stock, reservas: donde el dato <b>no puede</b> quedar mal</td><td>Volumen enorme, datos sin forma fija, lectura muy rápida</td></tr>
          </tbody>
        </table></div>
        <p><b>Las cuatro familias NoSQL y para qué sirve cada una:</b></p>
        <ul>
          <li><b>Clave-valor</b> (Redis): una caja por llave, sin estructura. Rapidísima. <b>Caché, sesiones, contadores.</b></li>
          <li><b>Documentos</b> (MongoDB): guarda documentos tipo JSON con estructura libre. <b>Catálogos con atributos variables, perfiles, contenido.</b></li>
          <li><b>Columnar</b> (Cassandra): optimizada para escribir muchísimo y leer por rangos. <b>Series de tiempo, eventos, logs, mediciones de sensores.</b></li>
          <li><b>Grafos</b> (Neo4j): guarda nodos y vínculos. <b>Redes sociales, recomendaciones, caminos.</b></li>
        </ul>
        <p><b>Pros de NoSQL:</b> escala horizontal nativa <i>(escalabilidad)</i> · acepta datos de forma cambiante sin
        migrar el esquema <i>(flexibilidad)</i> · lecturas muy rápidas cuando el dato ya está armado como se consume
        <i>(performance)</i>.</p>
        <p><b>Contras:</b> <b>no garantiza consistencia inmediata</b> → se mitiga no usándola para dinero ni stock ·
        no hay integridad referencial, así que los datos inconsistentes son responsabilidad tuya · las consultas que
        no previste son caras, porque el modelo se diseña <b>para las consultas</b> y no al revés · duplicación de
        datos como norma.</p>
        <p class="mini"><b>La respuesta que casi siempre gana:</b> <b>persistencia políglota</b> — cada dato en el
        motor que le conviene. En PaqueRed: <b>relacional</b> para puntos, casilleros, tarifas y depósitos (hay
        dinero y reservas, no puede quedar mal); <b>Redis</b> para la caché de fichas y casilleros libres;
        <b>columnar o de series de tiempo</b> para los eventos del casillero (apertura, cierre, temperatura), que son
        millones y solo se leen por rango de fechas.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>volumen muy grande de eventos</b>", "<b>atributos que varían
        según el tipo</b>", "<b>no se puede perder la consistencia del stock</b>". Y el reflejo: si hay <b>plata,
        reservas o stock</b>, <b>relacional</b>; si hay <b>eventos, mediciones o caché</b>, hay lugar para NoSQL.</p>
        <p><b>Ojo, conecta con:</b> en el parcial 2026, <code>EVENTO_CASILLERO</code> (apertura, cierre, temperatura)
        es exactamente el caso: altísimo volumen, estructura simple, solo se consulta por rango. Es el candidato a
        salir de la relacional.</p>

        <h1 class="sec">Sección 5 · Bases</h1>
        <p class="mini"><b>Nota sobre el orden:</b> puse <b>puerto</b> justo después de <b>IP</b>, antes que DNS,
        porque la analogía es la misma (dirección y departamento) y así no hay que volver atrás.</p>

        <h2>Cliente y servidor</h2>
        <p><b>Qué es:</b> uno pide y el otro responde. Se llama <b>arquitectura cliente-servidor</b>.</p>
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
        <p class="mini"><b>El término:</b> a cada ida y vuelta se le dice <b>petición</b> (<i>request</i>) y <b>respuesta</b> (<i>response</i>), y al conjunto, una <b>transacción HTTP</b>.</p>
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
          <li>Ese pedido lo atiende un <b>resolver</b> (el DNS del proveedor de internet o uno público como el 8.8.8.8), que si no sabe la respuesta <b>le pregunta a otros</b> hasta llegar al servidor que manda sobre ese dominio.</li>
          <li>El DNS responde la IP —lo que devuelve se llama <b>registro A</b>— <b>y dice por cuánto tiempo vale esa respuesta</b>: eso es el <b>TTL</b> (<i>time to live</i>), o sea, cuánto dura antes de volver a preguntar.</li>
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
          <li>En HTTPS, primero hay un <b>handshake TLS</b>: se ponen de acuerdo en una <b>clave de sesión</b> y el servidor muestra un <b>certificado</b>, firmado por una autoridad conocida, que prueba que es quien dice ser.</li>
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
        <p>A los “datos extra” se les dice <b>cabeceras</b> (<i>headers</i>): son como los renglones del sobre — de quién
        viene, en qué formato, si trae credencial. Al contenido se le dice <b>cuerpo</b> (<i>body</i>, o
        <i>payload</i>). Y al verbo + la dirección juntos, <b>endpoint</b>.</p>
        <p class="mini"><b>Dato que importa:</b> HTTP es <b>stateless</b>, o sea <b>sin estado</b>: el servidor
        <b>no se acuerda</b> de la petición anterior. Cada una llega como si fuera la primera. Eso explica casi todo
        lo de la sección 2.</p>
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
          <li>Los datos viajan en <b>JSON</b>, un formato de texto con pares “campo: valor” que cualquier lenguaje entiende.</li>
          <li>A cada cosa se le dice <b>recurso</b>, y la convención es nombrarlos con <b>sustantivos en plural</b>, nunca con verbos: <code>/envios</code> está bien, <code>/crearEnvio</code> está mal (el verbo ya lo pone el método).</li>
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

        <h1 class="sec">Sección 6 · Escalar: aguantar más gente</h1>

        <h2>Instancia</h2>
        <p><b>Qué es:</b> una copia de tu programa corriendo. Si tenés tres copias del mismo sistema andando a la vez,
        tenés <b>tres instancias</b>.</p>
        <p><b>Ejemplo:</b> una panadería con una sola caja. La caja es la instancia. Si se arma cola, abrís una segunda
        caja: <b>misma panadería, mismo precio, mismo todo</b>, pero ahora atienden dos. No cambiaste el negocio,
        duplicaste el mostrador.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Empaquetás tu programa con todo lo que necesita para correr (eso suele ser un <b>contenedor</b>, tipo Docker).</li>
          <li>Levantás ese paquete <b>N veces</b>, en la misma máquina o en varias.</li>
          <li>Cada copia es <b>idéntica</b> y <b>no sabe</b> que existen las otras.</li>
          <li>Alguien reparte el trabajo entre ellas: el balanceador, que viene abajo.</li>
        </ol>
        <p><b>Pros:</b> podés sumar capacidad sin tocar el código <i>(escalabilidad)</i> · si una se rompe, las otras
        siguen atendiendo <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> sólo funciona si las instancias son <b>intercambiables</b> — si una se guardó algo que las
        otras no tienen, se rompe → se mitiga sacando ese "algo" afuera (ver <b>stateless</b>).</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando escribís "<b>xN</b>" o dibujás cajas apiladas en el diagrama
        de despliegue.</p>

        <h2>Escalado vertical vs. horizontal</h2>
        <p><b>Qué es:</b> dos formas de aguantar más carga — <b>vertical</b> es agrandar la máquina, <b>horizontal</b>
        es poner más máquinas.</p>
        <p><b>Ejemplo:</b> la panadería otra vez. <b>Vertical</b>: contratás al empleado más rápido del país y le
        comprás una caja registradora carísima. Anda mejor… hasta que no existe nadie más rápido. <b>Horizontal</b>:
        abrís cinco cajas con empleados normales. Siempre podés abrir una sexta — y si una se enferma, las otras
        cuatro siguen.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Vertical:</b> le agregás al servidor más memoria, más disco, más procesador. Hay que <b>apagarlo</b> para hacerlo.</li>
          <li><b>Horizontal:</b> levantás más instancias y ponés un balanceador adelante.</li>
          <li>En horizontal, cada instancia atiende una parte del tráfico.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>Vertical</th><th>Horizontal</th></tr></thead>
          <tbody>
            <tr><td>Qué hacés</td><td>Agrandás <b>la</b> máquina</td><td>Ponés <b>más</b> máquinas</td></tr>
            <tr><td>Límite</td><td><b>Tiene techo físico</b>: no existe una máquina infinita</td><td>Sin techo: siempre podés sumar otra</td></tr>
            <tr><td>Qué resuelve</td><td>Performance, <b>pero NO disponibilidad</b>: sigue siendo una sola máquina que se puede caer</td><td><b>Performance Y disponibilidad</b></td></tr>
            <tr><td>Qué necesita</td><td>Nada especial</td><td><b>Balanceador</b> + que el sistema sea <b>stateless</b></td></tr>
          </tbody>
        </table></div>
        <p><b>Pros del horizontal:</b> no tiene techo <i>(escalabilidad)</i> · elimina el <b>punto único de falla</b>,
        o sea el componente que si se rompe deja todo muerto <i>(disponibilidad)</i> · podés apagar instancias cuando
        baja la demanda <i>(costo)</i>.</p>
        <p><b>Contras:</b> necesitás repartir el tráfico y que las instancias no guarden nada propio → se mitiga con
        balanceador + sesión afuera · lo que <b>no</b> se arregla solo es la base de datos, que sigue siendo una sola y
        termina siendo el cuello de botella → se mitiga con caché y réplicas (sección 3).</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>picos de tráfico</b>", "<b>el tráfico se multiplica por diez</b>",
        "<b>miles de usuarios simultáneos</b>", "<b>comprar hardware más caro sería un salto de costo enorme</b>".</p>
        <p><b>Ojo, conecta con:</b> un final plantea un proceso nocturno que <b>a veces supera las 24 horas</b> y aclara
        que comprar una máquina más potente es carísimo: la respuesta es <b>horizontal</b>, partiendo el trabajo y
        procesándolo en paralelo.</p>

        <h2>Balanceador de carga</h2>
        <p><b>Qué es:</b> el que recibe todos los pedidos y los reparte entre las instancias.</p>
        <p><b>Ejemplo:</b> el acomodador del supermercado que dice "caja 3, por favor". Los clientes no eligen la caja:
        él mira cuáles están libres y los manda. Si una cajera se va al baño, <b>deja de mandarle gente</b> y los demás
        ni se enteran.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Todo el tráfico entra <b>por el balanceador</b>, no directo a las instancias.</li>
          <li>Elige a cuál mandarlo con alguna regla: por turnos (<b>round robin</b>), al que tiene menos conexiones abiertas, o al que responde más rápido.</li>
          <li>Cada tanto le pregunta a cada instancia "¿estás viva?" — eso es un <b>health check</b> — y a la que no contesta <b>la saca de la rotación</b>.</li>
          <li>Cuando la instancia se recupera y vuelve a contestar, la reincorpora.</li>
        </ol>
        <p class="mini"><b>Un detalle que preguntan:</b> hay balanceadores de <b>capa 4</b>, que reparten mirando sólo
        IP y puerto (rápidos pero "ciegos"), y de <b>capa 7</b>, que entienden HTTP y pueden decidir según la dirección
        o las cabeceras — por ejemplo mandar <code>/admin</code> a un grupo de servidores y el resto a otro.</p>
        <p><b>Pros:</b> reparte la carga <i>(performance)</i> · saca de circulación lo que está caído
        <i>(disponibilidad)</i> · podés sumar o quitar instancias sin que el usuario note nada <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> <b>si hay uno solo, él mismo es el punto único de falla</b> → se mitiga teniendo dos ·
        agrega un salto más en el camino, o sea un poquito de demora.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> siempre que digas "escalado horizontal". <b>Van juntos.</b></p>
        <p><b>Ojo, conecta con:</b> hay un final donde los tres componentes <b>ya escalan bien</b> y la latencia sigue
        alta. Ahí la trampa es que el problema <b>no</b> es el balanceo: es un recurso compartido que no escala con
        ellos, casi siempre la base de datos.</p>

        <h2>Stateless vs. stateful (sin memoria y con memoria)</h2>
        <p><b>Qué es:</b> si el servidor <b>se acuerda</b> de vos entre un pedido y el siguiente, es <b>stateful</b>.
        Si no se acuerda de nada, es <b>stateless</b>.</p>
        <p><b>Ejemplo:</b> dos mozos. El <b>stateful</b> te atendió desde el principio: le decís "traeme otra igual" y
        sabe qué pediste. Problema: si se va a su casa, el que lo reemplaza <b>no tiene idea</b> y tenés que empezar de
        cero. El <b>stateless</b> no se acuerda de nadie, pero vos le mostrás el <b>ticket</b> con todo anotado: lo
        lee y te trae lo mismo. A ese le podés pedir a <b>cualquiera</b> de los mozos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Stateful:</b> al entrar, el servidor te crea un espacio en su memoria y te da un número ("sesión 123"). Ese número viaja en una <b>cookie</b> y en cada pedido el servidor busca tu espacio por ese número.</li>
          <li><b>Stateless:</b> al entrar, el servidor te da un <b>ticket firmado</b> con tus datos adentro. No guarda nada. En cada pedido vos le mostrás el ticket y él verifica la firma.</li>
          <li>Con dos instancias, el stateful se rompe: la instancia B <b>no tiene</b> el espacio que creó la A.</li>
          <li>Con stateless, da igual quién te atienda: cualquiera puede verificar la firma.</li>
        </ol>
        <p class="mini"><b>El parche que conviene saber:</b> para que el stateful funcione con varias instancias se
        usan <b>sticky sessions</b> (el balanceador te manda siempre a la misma). Es un parche malo: si esa instancia
        se cae, <b>perdés la sesión igual</b>, y además la carga queda mal repartida. La alternativa buena es
        <b>sacar la sesión afuera</b>, a una memoria compartida como Redis, o directamente usar un token.</p>
        <p><b>Pros de stateless:</b> escalás horizontalmente de verdad <i>(escalabilidad)</i> · si una instancia muere
        no se pierde nada <i>(disponibilidad)</i> · el servidor usa menos memoria <i>(uso de recursos)</i>.</p>
        <p><b>Contras:</b> el ticket viaja en cada pedido, o sea más bytes · y <b>no se puede "romper" un ticket ya
        entregado</b> antes de que venza → se mitiga con tickets de vida corta.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> es la <b>condición</b> para el escalado horizontal. Siempre que
        propongas más instancias, aclaralo.</p>

        <h2>Sesión vs. JWT</h2>
        <p><b>Qué es:</b> dos maneras de que el servidor sepa quién sos. La <b>sesión</b> guarda tus datos en el
        servidor y te da un número; el <b>JWT</b> te da tus datos a vos, firmados.</p>
        <p><b>Ejemplo:</b> entrar a un edificio. <b>Sesión</b>: dejás el DNI en recepción y te dan una ficha con el
        número 47. Tus datos quedan <b>en el cajón de recepción</b>; la ficha sola no dice nada. Si cambian de
        recepcionista y se perdió el cajón, sos un desconocido. <b>JWT</b>: te dan una <b>credencial plastificada</b>
        con tu nombre, a qué pisos podés subir y hasta cuándo vale, con el sello de la empresa. Cualquier guardia la
        mira, reconoce el sello y te deja pasar <b>sin llamar a nadie</b>.</p>
        <p><b>Cómo funciona el JWT:</b></p>
        <ol>
          <li>Te logueás una vez. El servidor arma un texto con tus datos: quién sos, qué roles tenés, cuándo vence.</li>
          <li>Le aplica una <b>firma</b> con una clave que sólo él conoce, y te lo manda.</li>
          <li>En cada pedido, vos mandás ese texto en una cabecera: <code>Authorization: Bearer ...</code></li>
          <li>El servidor <b>recalcula la firma</b>: si coincide, el contenido no fue alterado y le cree.</li>
        </ol>
        <p class="mini"><b>Ojo con esto, que es pregunta de examen:</b> el JWT está <b>firmado, no cifrado</b>.
        Cualquiera que lo intercepte <b>puede leer lo que dice</b> — lo que no puede es <b>cambiarlo</b> sin romper la
        firma. Por eso <b>nunca</b> se ponen datos sensibles adentro.</p>
        <p><b>Pros del JWT:</b> el servidor no guarda nada → escalás horizontal sin sticky sessions
        <i>(escalabilidad)</i> · sirve igual para web, app y otras empresas <i>(interoperabilidad)</i> · no hay que ir
        a la base en cada pedido para saber quién sos <i>(performance)</i>.</p>
        <p><b>Contras:</b> <b>no se puede revocar</b>: si echás a alguien, su credencial sigue sirviendo hasta que
        venza → se mitiga con vencimientos cortos (minutos) más un <b>refresh token</b> para renovarla · si le
        cambiás los permisos, el token viejo sigue diciendo los de antes.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>acceso desde web y desde app</b>", "<b>login de usuarios</b>",
        "<b>varios servicios tienen que saber quién es</b>".</p>
        <p><b>Ojo, conecta con:</b> el parcial de PetGuardian lo pregunta tal cual: "<b>¿cómo aplicaría tokens JWT y
        qué ventajas presenta frente a sesiones tradicionales de servidor?</b>".</p>

        <h2>Qué lleva adentro un JWT y cómo se valida sin preguntar</h2>
        <p><b>Qué es:</b> el detalle de <b>qué datos</b> se meten en el token y de <b>cómo hace cada servicio</b> para
        creerle sin llamar por teléfono al servicio de usuarios en cada pedido.</p>
        <p><b>Ejemplo:</b> el pasaporte. Adentro dice <b>quién sos</b>, <b>quién lo emitió</b>, <b>hasta cuándo
        vale</b> y <b>para qué países sirve</b>. El oficial de migraciones de cualquier aeropuerto lo verifica
        <b>mirando el holograma y el sello</b>: no llama por teléfono al país que lo emitió. Puede hacerlo porque
        conoce <b>cómo se ve un sello auténtico</b> de ese país, no porque tenga línea directa.</p>
        <p><b>Las tres partes del token:</b> <b>cabecera</b> (qué algoritmo de firma se usó) · <b>carga útil</b>
        (<i>payload</i>: los datos, que se llaman <b>claims</b> o afirmaciones) · <b>firma</b>. Van pegadas con
        puntos y codificadas, <b>no cifradas</b>.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Qué incluir</th><th>Claim</th><th>Para qué</th></tr></thead>
          <tbody>
            <tr><td><b>Quién es</b></td><td><code>sub</code> (subject)</td><td>El id del usuario. <b>El id, no el nombre ni el mail.</b></td></tr>
            <tr><td><b>Qué puede hacer</b></td><td><code>roles</code> / <code>scope</code></td><td>Los roles o permisos, para que cada servicio autorice sin consultar</td></tr>
            <tr><td><b>Sobre qué puede</b></td><td><code>tenant</code> / <code>id_empresa</code></td><td>El <b>alcance</b>: si un operador de una empresa socia "solo ve sus estaciones", eso va acá</td></tr>
            <tr><td><b>Cuándo vence</b></td><td><code>exp</code></td><td>Vencimiento corto: <b>5 a 15 minutos</b>. Es la única defensa contra un token robado</td></tr>
            <tr><td><b>Desde cuándo</b></td><td><code>iat</code></td><td>Momento de emisión</td></tr>
            <tr><td><b>Quién lo emitió</b></td><td><code>iss</code> (issuer)</td><td>Para rechazar tokens de otro emisor</td></tr>
            <tr><td><b>Para quién</b></td><td><code>aud</code> (audience)</td><td>Para que un token de la app no sirva en el panel de administración</td></tr>
            <tr><td><b>Identificador único</b></td><td><code>jti</code></td><td>Permite llevar una lista negra de tokens revocados</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Qué NO incluir, que también se evalúa:</b> contraseñas, documentos, tarjetas, el mail, nada
        sensible — <b>el payload se lee sin ninguna clave</b>, está firmado pero no cifrado. Tampoco datos que cambien
        seguido, porque el token va a seguir diciendo lo viejo hasta que venza. Y nada largo: viaja en una cabecera
        <b>en cada pedido</b>.</p>
        <p><b>Cómo lo validan los servicios sin consultar al servicio de usuarios:</b></p>
        <ol>
          <li>El servicio de usuarios firma el token con una <b>clave privada</b> que no comparte con nadie. Eso es <b>firma asimétrica</b>.</li>
          <li>Publica <b>una sola vez</b> la <b>clave pública</b> correspondiente, en una dirección conocida.</li>
          <li>Cada servicio <b>se baja esa clave pública al arrancar</b> y la guarda en memoria. Una vez, no por pedido.</li>
          <li>En cada solicitud, el servicio <b>verifica la firma localmente</b> con esa clave pública, y además chequea <code>exp</code>, <code>iss</code> y <code>aud</code>. Si todo cierra, lee los roles del payload y autoriza. <b>Cero llamadas de red.</b></li>
        </ol>
        <p class="mini"><b>La alternativa más simple es firma simétrica</b>: una <b>clave secreta compartida</b> entre
        todos los servicios. Funciona y es más fácil, pero <b>cualquier servicio que la tenga puede emitir tokens</b>,
        no solo validarlos — si uno se ve comprometido, se pueden falsificar tokens de todo el sistema. Con asimétrica,
        el que valida <b>solo puede validar</b>. Decir esta diferencia es lo que distingue la respuesta completa.</p>
        <p><b>Pros:</b> cada servicio autoriza por su cuenta, así que el servicio de usuarios <b>no es cuello de
        botella ni punto único de falla</b> <i>(escalabilidad, disponibilidad)</i> · no hay una llamada de red por
        pedido <i>(performance)</i>.</p>
        <p><b>Contras:</b> <b>no se puede revocar</b> un token ya emitido → se mitiga con vencimiento corto más un
        <b>refresh token</b> de vida larga, guardado del lado del servidor y <b>sí revocable</b>, con el que se piden
        tokens nuevos · si cambiás los permisos de alguien, tarda hasta un vencimiento en tener efecto → se acepta, o
        se agrega una lista negra por <code>jti</code> para los casos urgentes.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>¿cómo manejaría las sesiones?</b>", "<b>servidores
        stateless</b>", "<b>qué información incluiría el token</b>", "<b>sin consultar al servicio de usuarios en cada
        solicitud</b>". Esa última frase es la que pide, textual, <b>firma asimétrica con clave pública</b>.</p>

        <h2>Autoescalado</h2>
        <p><b>Qué es:</b> que las instancias se prendan y se apaguen solas según cuánta gente haya.</p>
        <p><b>Ejemplo:</b> el supermercado que abre cajas cuando la fila pasa de cinco personas y las cierra cuando se
        vacía. Nadie llama al gerente: hay una <b>regla</b> y se cumple sola.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una <b>métrica</b> para mirar: cuánto procesador se está usando, cuántos pedidos por segundo llegan, cuántos mensajes se acumularon en la cola.</li>
          <li>Definís un <b>umbral</b> y una <b>regla</b>: "si el procesador pasa del 70% por 5 minutos, sumá una instancia".</li>
          <li>El sistema la levanta, el balanceador la detecta con el health check y le empieza a mandar tráfico.</li>
          <li>Cuando baja la demanda, las apaga — y, si estás en la nube, <b>dejás de pagarlas</b>.</li>
        </ol>
        <p><b>Pros:</b> aguanta picos que no podías predecir <i>(escalabilidad)</i> · no pagás capacidad ociosa el
        resto del año <i>(costo)</i>.</p>
        <p><b>Contras:</b> <b>tarda</b>: levantar una instancia lleva de segundos a minutos, así que un pico instantáneo
        igual te pega → se mitiga manteniendo un mínimo de instancias prendidas y amortiguando con una cola · si la
        regla está mal puesta, prende y apaga sin parar.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>Hot Sale</b>", "<b>picos difíciles de predecir</b>", "<b>el resto
        del año el tráfico es normal</b>".</p>

        <h1 class="sec">Sección 7 · Velocidad: que responda rápido</h1>

        <h2>Caché</h2>
        <p><b>Qué es:</b> guardar a mano una respuesta que te piden seguido, para no ir a buscarla cada vez.</p>
        <p><b>Ejemplo:</b> trabajás en una biblioteca y 50 personas por día te preguntan a qué hora cierra. La primera
        vez vas hasta la oficina a averiguar. Después lo anotás en un <b>papelito</b> en el mostrador y contestás sin
        moverte. El papelito es la caché; la oficina es la base de datos; el viaje que te ahorrás es la consulta.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Llega un pedido y <b>primero se mira la caché</b>.</li>
          <li>Si está y <b>todavía vale</b>, se contesta con eso: a eso se le dice <b>acierto</b> (<i>hit</i>). La base <b>ni se entera</b>.</li>
          <li>Si no está o ya venció, se va a la base: es un <b>fallo</b> (<i>miss</i>). Se guarda una copia y se contesta.</li>
          <li>El siguiente que pregunte lo mismo ya tiene un acierto.</li>
        </ol>
        <p><b>Las tres decisiones que hay que tomar (y que te pueden preguntar):</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Decisión</th><th>De qué se trata</th></tr></thead>
          <tbody>
            <tr><td><b>Qué guardar</b></td><td>Lo que se pide <b>mucho</b> y cambia <b>poco</b>. Nunca datos personales en una caché compartida, ni credenciales.</td></tr>
            <tr><td><b>Cuánto dura</b> (el TTL)</td><td>El <b>tiempo de vida</b> de la copia. Fotos y archivos: días. Un listado: segundos. El saldo de tu cuenta: nada.</td></tr>
            <tr><td><b>Cómo se borra antes</b> (invalidación)</td><td>Si el dato cambió y no querés esperar al vencimiento: o lo <b>borrás a mano</b> cuando se modifica, o le ponés al archivo un <b>nombre nuevo</b> cada vez que cambia, así nadie pide el viejo.</td></tr>
            <tr><td><b>Dónde vive</b></td><td>En el <b>navegador</b> del usuario (la más rápida, sólo para él) · en un <b>servidor intermedio</b> compartido · en una <b>memoria aparte</b> tipo Redis que comparten todas tus instancias.</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Con números, que es como conviene contestarlo:</b> si un listado se consulta 10.000 veces
        por minuto y le ponés 30 segundos de vida, la base pasa a recibir <b>2 consultas por minuto</b> en vez de
        10.000. El costo: durante esos 30 segundos alguien puede ver algo que ya cambió.</p>
        <p><b>Pros:</b> el origen deja de trabajar: no busca, no calcula, no arma nada <i>(performance)</i> · aguanta
        picos sin tocar la base <i>(escalabilidad)</i> · si el origen se cae un rato, la caché sigue contestando
        <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> <b>podés estar mostrando algo viejo</b> → se mitiga eligiendo bien el tiempo de vida y
        borrando la copia cuando el dato cambia · si cacheás algo personal en un lugar compartido, se lo podés mostrar
        a otro → se mitiga marcando esas respuestas como privadas.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>se repiten las mismas consultas</b>", "<b>alto volumen de
        accesos concurrentes a la base</b>", "<b>evitar accesos innecesarios</b>".</p>
        <p><b>Ojo, conecta con:</b> el parcial de PetGuardian lo pregunta así: "muchos actores externos <b>repiten las
        mismas consultas en períodos cortos</b>, generando alto volumen contra la base principal. ¿Qué mecanismos
        incorporaría?".</p>

        <h2>CDN</h2>
        <p><b>Qué es:</b> una red de servidores repartidos por el mundo que guardan copias de tus archivos y se los dan
        al usuario desde el más cercano.</p>
        <p><b>Ejemplo:</b> una cadena de sucursales. Si tenés <b>un</b> depósito central en Buenos Aires, el que compra
        en Salta espera tres días. Si ponés una sucursal en cada provincia con los productos que más salen, el de
        Salta lo tiene al otro día — <b>y el depósito central deja de despachar</b>. Las sucursales son los nodos de la
        CDN; el depósito es tu servidor, que en la jerga se llama <b>origen</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El DNS manda al usuario al <b>nodo más cercano</b> (acá se nota por qué hacía falta entender DNS primero).</li>
          <li>Si ese nodo tiene el archivo, se lo da <b>al instante</b>.</li>
          <li>Si no lo tiene, <b>se lo pide a tu servidor una sola vez</b>, se lo guarda y se lo entrega.</li>
          <li>A partir de ahí, todos los de esa zona lo reciben del nodo.</li>
        </ol>
        <p><b>Pros:</b> baja la demora porque el contenido viaja menos <i>(performance)</i> · <b>los bytes los paga la
        CDN, no tu servidor</b>, que es el argumento fuerte cuando el enunciado habla de ancho de banda <i>(costo)</i> ·
        absorbe picos globales sin tocar tu origen <i>(escalabilidad)</i> · aguanta ataques de saturación en el borde
        <i>(seguridad)</i>.</p>
        <p><b>Contras:</b> sirve para archivos que son <b>iguales para todos</b> — fotos, videos, el código de la
        página—, <b>no</b> para respuestas personalizadas → se mitiga dejando lo dinámico fuera de la CDN · puede
        quedar contenido viejo → se mitiga con el nombre nuevo por versión.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>los contenidos multimedia tardan en cargar</b>", "<b>se satura
        el ancho de banda</b>", "<b>la transferencia de archivos grandes desde un único servidor</b>".</p>
        <p><b>Ojo, conecta con:</b> aparece casi textual en dos finales: uno dice que los videos de las lecciones están
        <b>en el servidor del propio sistema</b> y saturan el ancho de banda; otro, que la vista de publicaciones
        demora y <b>el ancho de banda se consume en imágenes</b>. En los dos, la respuesta es object storage + CDN.</p>

        <h2>Object storage</h2>
        <p><b>Qué es:</b> un lugar aparte, pensado para guardar archivos, donde van las fotos y los videos — <b>no</b>
        en la base de datos.</p>
        <p><b>Ejemplo:</b> el guardarropa de un boliche. No entrás a la pista con la campera: la dejás en el
        guardarropa y te llevás <b>un número</b>. La pista es la base de datos (ágil, para moverse); el guardarropa es
        el object storage; el número es la <b>dirección del archivo</b>, lo único que guarda la base.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El usuario sube una foto.</li>
          <li>El sistema la manda al object storage, que la guarda y devuelve <b>una dirección</b>.</li>
          <li>En la base guardás <b>sólo esa dirección</b>, como una columna de texto más.</li>
          <li>Cuando hay que mostrarla, el backend <b>entrega la dirección</b> y el navegador va a buscar el archivo solo — normalmente a través de la CDN.</li>
        </ol>
        <p><b>Pros:</b> la base <b>no engorda</b> con archivos y sigue rápida <i>(performance)</i> · tu servidor deja de
        transferir archivos pesados <i>(uso de recursos)</i> · se combina derecho con la CDN <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> el archivo y el dato <b>viven en dos lugares</b>, así que hay que cuidar que no queden
        archivos huérfanos ni direcciones rotas → se mitiga con un proceso de limpieza · hay que pensar <b>quién puede
        ver cada archivo</b>, porque una dirección pública la abre cualquiera → se mitiga con direcciones que vencen.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> siempre que el enunciado mencione <b>fotos, videos, PDFs,
        comprobantes o archivos adjuntos</b>. La frase es: <b>en la base va la dirección, nunca el archivo</b>.</p>
        <p><b>Ojo, conecta con:</b> el historial médico de PetGuardian "puede incluir <b>archivos adjuntos</b> —recetas,
        estudios o imágenes—". En el modelo de datos eso es una tabla hija con la dirección, no un campo binario.</p>

        <h2>Réplica de lectura</h2>
        <p><b>Qué es:</b> una copia de la base de datos que <b>sólo se puede leer</b>, para que las consultas pesadas no
        molesten a la base principal.</p>
        <p><b>Ejemplo:</b> una biblioteca con un <b>libro original</b> y varias <b>fotocopias</b>. El original se usa
        para anotar cambios; las fotocopias, para que la gente lea. Así, los 200 que vienen a leer no hacen cola
        detrás del que está escribiendo. Eso sí: si recién anotaron algo en el original, <b>la fotocopia puede tardar
        un rato</b> en tenerlo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Todas las <b>escrituras</b> (alta, modificación, baja) van a la base <b>principal</b>.</li>
          <li>La principal le va mandando esos cambios a las réplicas, en forma continua.</li>
          <li>Las <b>consultas</b> pesadas —reportes, tableros, listados grandes— se mandan a una <b>réplica</b>.</li>
          <li>La principal queda libre para atender las operaciones del día a día.</li>
        </ol>
        <p><b>Pros:</b> las consultas pesadas dejan de frenar las operaciones <i>(performance)</i> · podés sumar más
        réplicas si hacen falta <i>(escalabilidad)</i> · si la principal se cae, una réplica puede tomar su lugar
        <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> <b>la copia va unos instantes atrás</b> — a eso se le dice <b>consistencia eventual</b> —
        así que no sirve para leer algo que acabás de escribir → se mitiga mandando esas lecturas puntuales a la
        principal · cuesta plata y hay que operarla.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>reportes pesados</b>", "<b>el tablero demora</b>", "<b>consultas
        analíticas sobre muchos datos</b>", y siempre como <b>paso previo</b> a desnormalizar.</p>

        <h1 class="sec">Sección 8 · Comunicación: cómo se hablan las partes</h1>

        <h2>Sincrónico vs. asincrónico</h2>
        <p><b>Qué es:</b> si el que pide <b>espera</b> la respuesta para poder seguir (sincrónico) o <b>deja el
        pedido</b> y sigue con lo suyo (asincrónico).</p>
        <p><b>Ejemplo:</b> dos formas de pedir un café. <b>Sincrónico</b>: te quedás parado en la barra hasta que te lo
        dan. Si el barista tarda, <b>vos tardás</b>. <b>Asincrónico</b>: dejás el pedido, te dan un número y te sentás.
        Cuando está, te llaman. Si el barista tarda, vos igual estás sentado mirando el celular — <b>pero no sabés
        cuándo va a estar</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Sincrónico:</b> A llama a B y <b>queda bloqueado</b> esperando. Es lo que pasa en una llamada HTTP normal.</li>
          <li>Si B tarda 5 segundos, la respuesta al usuario tarda 5 segundos. Y si B está caído, A <b>falla también</b>.</li>
          <li><b>Asincrónico:</b> A deja un <b>mensaje</b> en una cola y contesta al usuario al instante ("recibido").</li>
          <li>B toma el mensaje cuando puede y lo procesa. Si B está caído, el mensaje <b>espera</b> en la cola.</li>
        </ol>
        <p><b>Pros del asincrónico:</b> el usuario no espera lo que no necesita esperar <i>(performance)</i> · si el que
        procesa se cae, nada se pierde <i>(disponibilidad, tolerancia a fallos)</i> · amortigua picos: entran 10.000
        pedidos y se procesan al ritmo que se pueda <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> el resultado <b>no es inmediato</b>, así que hay que avisarle al usuario de alguna forma →
        se mitiga con un estado "en proceso" que se puede consultar, o con un aviso cuando termina · es más difícil de
        seguir cuando algo sale mal <i>(mantenibilidad)</i> → se mitiga con trazas (sección 8).</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>el proceso es lento y el usuario espera</b>", "<b>enviar mails o
        notificaciones</b>", "<b>generar reportes</b>", "<b>procesar un archivo grande</b>", "<b>facturación</b>".
        Regla práctica: <b>si el usuario no necesita el resultado para seguir, va asincrónico</b>.</p>

        <h2>Cola y broker</h2>
        <p><b>Qué es:</b> la <b>cola</b> es una fila de mensajes esperando ser procesados; el <b>broker</b> es el
        programa que administra esas colas — RabbitMQ, por ejemplo.</p>
        <p><b>Ejemplo:</b> la cinta de una fábrica. Los que arman cajas las van <b>poniendo</b> en la cinta
        (<b>productores</b>); los que las etiquetan las van <b>sacando</b> (<b>consumidores</b>). La cinta es la cola;
        la fábrica que la hizo andar es el broker. Si los que etiquetan se van a almorzar, <b>las cajas quedan en la
        cinta</b>, no se pierden. Y si se junta mucho, poné dos personas más a etiquetar.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El <b>productor</b> le manda un mensaje al broker y se olvida.</li>
          <li>El broker lo guarda en la cola, <b>en orden de llegada</b> (eso se llama FIFO: el primero que entra es el primero que sale).</li>
          <li>Un <b>consumidor</b> lo toma, lo procesa, y le avisa al broker que terminó bien. Ese aviso se llama <b>ACK</b> (acuse de recibo).</li>
          <li>Con el ACK, el broker <b>borra</b> el mensaje. Si el consumidor se muere antes de dar el ACK, el mensaje <b>vuelve a la cola</b> y lo agarra otro.</li>
        </ol>
        <p class="mini"><b>Para el diagrama de componentes:</b> el broker se dibuja como un componente aparte, con el
        estereotipo <code>«broker» RabbitMQ</code>, el productor apuntando hacia él y el consumidor saliendo de él. El
        protocolo que se escribe en el conector es <b>AMQP (puerto 5672)</b>. Las flechas <b>no</b> van del productor al
        consumidor: <b>ninguno de los dos se conoce</b>, los dos conocen al broker. Eso es el <b>desacople</b>.</p>
        <p><b>Pros:</b> desacopla: productor y consumidor no se conocen ni tienen que estar vivos al mismo tiempo
        <i>(modificabilidad)</i> · amortigua picos <i>(escalabilidad)</i> · nada se pierde si el consumidor se cae
        <i>(tolerancia a fallos)</i> · podés sumar consumidores para ir más rápido <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> es <b>una pieza más</b> que hay que instalar, monitorear y que puede caerse → se mitiga con
        el broker en alta disponibilidad · si los consumidores no dan abasto, la cola crece sin parar → se mitiga
        monitoreando el <b>largo de la cola</b> y autoescalando por esa métrica.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>desacoplar</b>", "<b>el pedido no se puede perder</b>", "<b>el
        servicio externo a veces no responde</b>", "<b>procesamiento en segundo plano</b>".</p>

        <h2>Publicación y suscripción (pub/sub)</h2>
        <p><b>Qué es:</b> el que publica un hecho <b>no sabe</b> quién lo va a escuchar, y pueden escucharlo <b>varios
        a la vez</b>.</p>
        <p><b>Ejemplo:</b> la radio. La locutora anuncia "hubo un corte en Avenida Mitre". No le habla a nadie en
        particular: lo escuchan el taxista, el que va al trabajo y el de la municipalidad, y <b>cada uno hace algo
        distinto</b> con la misma noticia. Si mañana aparece un oyente nuevo, la locutora <b>no cambia nada</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Pasa algo relevante. Un servicio <b>publica un evento</b> con un nombre en pasado: <code>PedidoConfirmado</code>.</li>
          <li>El evento va a un <b>tema</b> (<i>topic</i>), que es como el canal de radio.</li>
          <li>Los servicios <b>suscriptos</b> a ese tema reciben <b>cada uno su copia</b>.</li>
          <li>Facturación factura, Notificaciones manda el mail, Estadísticas suma uno. <b>El que publicó no se enteró de nada.</b></li>
        </ol>
        <p class="mini"><b>La diferencia con la cola, que es lo que suelen preguntar:</b> en una <b>cola</b>, el
        mensaje lo procesa <b>UNO</b> de los consumidores (es reparto de trabajo). En <b>pub/sub</b>, el evento lo
        reciben <b>TODOS</b> los suscriptos (es difusión de una noticia).</p>
        <p><b>Pros:</b> agregás un consumidor nuevo <b>sin tocar</b> al que publica <i>(modificabilidad,
        extensibilidad)</i> · el que publica no espera a nadie <i>(performance)</i>.</p>
        <p><b>Contras:</b> <b>nadie tiene la foto completa</b> de qué pasó con un evento → se mitiga con trazas y
        monitoreo · el orden entre eventos distintos no está garantizado → se mitiga diseñando los consumidores para
        que no dependan del orden.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>cuando se confirma un pedido hay que facturar, avisar al cliente
        y actualizar el stock</b>" — tres cosas distintas disparadas por un mismo hecho. Y cuando dice "<b>sin
        modificar el servicio existente</b>".</p>

        <h2>Reintentos, idempotencia y DLQ</h2>
        <p><b>Qué es:</b> las tres piezas que hacen que un mensaje que falla <b>no se pierda ni se duplique</b>.</p>
        <p><b>Ejemplo:</b> mandás un mail importante y no llega. Lo mandás otra vez (<b>reintento</b>). Pero capaz el
        primero sí llegó y ahora la persona tiene dos — entonces le ponés arriba "ref. #4471", así ve que es <b>el
        mismo</b> y no hace el trámite dos veces (<b>idempotencia</b>). Y si después de cinco intentos el mail rebota
        siempre, lo dejás en una carpeta "revisar a mano" en vez de seguir probando para siempre (<b>DLQ</b>).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El consumidor falla (se cayó la red, el otro servicio no contestó). <b>No da el ACK</b>.</li>
          <li>El broker se lo entrega otra vez, esperando cada vez un poco más: 1 s, 2 s, 4 s, 8 s. Eso es <b>reintento con espera creciente</b> (<i>backoff exponencial</i>), y sirve para no rematar a un servicio que ya está en problemas.</li>
          <li>Como el mensaje puede llegar <b>dos veces</b>, el consumidor tiene que ser <b>idempotente</b>: procesarlo dos veces tiene que dar <b>el mismo resultado</b> que procesarlo una. Se logra con una <b>clave única</b> por mensaje, que se guarda; si la clave ya está, se descarta y se contesta OK.</li>
          <li>Si después de N intentos sigue fallando, el mensaje va a una <b>cola de mensajes muertos</b> (DLQ, <i>dead letter queue</i>): queda guardado aparte para revisarlo, y <b>deja de trabar la cola principal</b>.</li>
        </ol>
        <p class="mini"><b>La frase para el parcial:</b> "el broker garantiza <b>al menos una entrega</b>, no
        exactamente una; por eso el consumidor <b>debe</b> ser idempotente". Y el ejemplo concreto: sin idempotencia,
        un reintento puede <b>cobrarle dos veces</b> al cliente.</p>
        <p><b>Pros:</b> los errores pasajeros se arreglan solos <i>(tolerancia a fallos)</i> · nada se pierde en
        silencio <i>(confiabilidad)</i> · un mensaje roto no frena a los demás <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> si nadie mira la DLQ, es un cementerio → se mitiga con una <b>alerta</b> cuando la DLQ tiene
        mensajes · la clave de idempotencia hay que guardarla en algún lado.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>no se puede cobrar dos veces</b>", "<b>el servicio externo a
        veces falla</b>", "<b>garantizar que el pedido se procese</b>".</p>

        <h2>Timeout y circuit breaker</h2>
        <p><b>Qué es:</b> el <b>timeout</b> es cortar la espera a los X segundos; el <b>circuit breaker</b> es dejar de
        llamar a un servicio que ya sabés que está caído.</p>
        <p><b>Ejemplo:</b> la térmica de tu casa. Si hay un cortocircuito, <b>salta</b> y corta la luz de ese ambiente
        — no deja que se quemen los cables de toda la casa. Después de un rato la levantás para probar: si vuelve a
        saltar, el problema sigue; si queda, todo normal. El timeout es lo anterior: no te quedás diez minutos
        esperando que la lamparita prenda, a los dos segundos ya sabés que no prende.</p>
        <p><b>Cómo funciona el circuit breaker (tres estados):</b></p>
        <ol>
          <li><b>Cerrado:</b> todo normal, las llamadas pasan. Se van contando las que fallan.</li>
          <li>Si fallan <b>muchas seguidas</b> (digamos 50% en un minuto), pasa a <b>abierto</b>.</li>
          <li><b>Abierto:</b> las llamadas <b>fallan al instante</b>, sin ni siquiera intentar. El servicio caído deja de recibir presión y tu usuario deja de esperar 30 segundos para nada.</li>
          <li>Después de un rato pasa a <b>medio abierto</b>: deja pasar <b>una</b> llamada de prueba. Si sale bien, vuelve a cerrado; si falla, vuelve a abierto.</li>
        </ol>
        <p class="mini"><b>Por qué importa (y es la justificación que esperan):</b> sin esto, un servicio lento
        <b>arrastra a los demás</b> — cada llamada deja un hilo esperando, los hilos se agotan y se cae lo que
        funcionaba bien. Eso se llama <b>falla en cascada</b>, y el circuit breaker es lo que la corta. Se combina con
        una <b>respuesta degradada</b>: si el servicio de recomendaciones está abierto, mostrás los más vendidos en
        vez de un error.</p>
        <p><b>Pros:</b> evita la falla en cascada <i>(tolerancia a fallos, disponibilidad)</i> · el usuario recibe una
        respuesta rápida aunque sea parcial <i>(performance)</i> · le da aire al servicio caído para recuperarse.</p>
        <p><b>Contras:</b> si los umbrales están mal puestos, corta cuando no hacía falta → se mitiga midiendo y
        ajustando · hay que decidir <b>qué devolver</b> mientras está abierto → se mitiga con la respuesta degradada.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>un servicio externo responde lento o falla</b>", "<b>evitar que
        la falla se propague</b>", "<b>pasarela de pagos</b>", "<b>integración con un tercero</b>".</p>
        <p><b>Ojo, conecta con:</b> el parcial de 2025 lo pide por nombre junto con reintentos, y en los finales
        aparece como "el sistema completo se vuelve inestable cuando un solo servicio falla".</p>

        <h2>Webhook y WebSocket</h2>
        <p><b>Qué es:</b> dos formas de que te avisen <b>sin que vos preguntes</b>. El <b>webhook</b> es un aviso
        suelto de servidor a servidor; el <b>WebSocket</b> es una línea abierta permanente.</p>
        <p><b>Ejemplo:</b> esperás un paquete. La opción mala es <b>llamar al correo cada 5 minutos</b> para preguntar
        — eso se llama <i>polling</i> y gasta al dos. El <b>webhook</b> es dejarle tu teléfono: cuando llega, <b>el
        correo te llama a vos</b>, una vez. El <b>WebSocket</b> es quedarse <b>al teléfono</b> con el correo todo el
        día: carísimo para un paquete, pero ideal si tienen que hablar todo el tiempo — como un chat.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Webhook:</b> vos le das al otro sistema <b>una dirección tuya</b>. Cuando pasa el hecho, él te manda un pedido HTTP a esa dirección.</li>
          <li>Vos lo recibís, verificás que <b>es él de verdad</b> (con una firma) y contestás rápido. Como puede reintentar, tiene que ser <b>idempotente</b>.</li>
          <li><b>WebSocket:</b> el navegador abre una conexión que <b>queda abierta</b>, y por ahí viajan mensajes <b>en los dos sentidos</b> sin volver a pedir nada.</li>
          <li>Esa conexión vive en <b>una</b> instancia, así que con varias instancias hace falta que el broker reparta los mensajes entre ellas.</li>
        </ol>
        <p><b>Pros:</b> te enterás al instante y sin preguntar al vacío <i>(performance, uso de recursos)</i> · el
        webhook es la forma estándar de integrarse con terceros, tipo Mercado Pago <i>(interoperabilidad)</i>.</p>
        <p><b>Contras:</b> el webhook se puede <b>perder</b> si tu sistema estaba caído → se mitiga con reintentos del
        otro lado y una consulta de respaldo por si acaso · el WebSocket <b>consume una conexión por usuario</b>, lo
        que complica el escalado <i>(escalabilidad)</i> → se mitiga usándolo sólo donde hace falta.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>webhook</b> → "la pasarela de pagos nos tiene que avisar cuando
        se acredita". <b>WebSocket</b> → "chat", "seguimiento en vivo del repartidor", "el tablero se actualiza solo".</p>

        <h2>Saga: una transacción que cruza servicios</h2>
        <p><b>Qué es:</b> la forma de hacer que una operación que toca <b>varios servicios con bases distintas</b>
        quede coherente, cuando ya no se puede usar una transacción de base de datos.</p>
        <p><b>Ejemplo:</b> organizar un viaje reservando vuelo, hotel y auto en tres agencias distintas. No existe un
        botón que confirme los tres de golpe: reservás uno, después otro, después otro. Y si el auto no estaba
        disponible, <b>no podés "deshacer" mágicamente</b>: tenés que <b>llamar a cancelar</b> el hotel y el vuelo.
        Esa cancelación es la <b>compensación</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>La operación se parte en <b>pasos locales</b>, cada uno con su propia transacción dentro de su servicio.</li>
          <li>Cada paso, al terminar, <b>dispara el siguiente</b> — con un evento (coreografía) o con un coordinador que va mandando (orquestación).</li>
          <li>Si un paso falla, se ejecutan las <b>compensaciones</b> de los pasos ya hechos, <b>en orden inverso</b>.</li>
          <li>El resultado no es inmediato: hay un rato en que el sistema está <b>a medio camino</b>. Eso es <b>consistencia eventual</b>.</li>
        </ol>
        <p><b>Pros:</b> permite operaciones de negocio completas sin base compartida <i>(escalabilidad,
        independencia)</i> · cada servicio sigue siendo dueño de sus datos.</p>
        <p><b>Contras:</b> <b>no hay "deshacer" real</b>: la compensación es otra operación de negocio y a veces no
        existe (no podés "des-enviar" un mail) → se mitiga diseñando pasos reversibles y dejando los irreversibles
        para el final · hay estados intermedios visibles → se mitiga mostrando "en proceso" al usuario · es
        <b>bastante más complejo</b> de entender y depurar.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando propongas microservicios y el enunciado tenga una operación
        que toca varios ("reservar y cobrar", "confirmar pedido y descontar stock"). <b>Es el costo que hay que
        nombrar</b> al elegir microservicios: perdés la transacción.</p>

        <h2>Coreografía vs. orquestación</h2>
        <p><b>Qué es:</b> dos maneras de coordinar varios servicios. En la <b>orquestación</b> hay un jefe que va
        diciendo qué hacer; en la <b>coreografía</b> no hay jefe y cada uno reacciona a lo que pasa.</p>
        <p><b>Ejemplo:</b> una orquesta y una murga. En la <b>orquesta</b> el director marca cada entrada: el músico
        mira al director, no a los demás. Es clarísimo quién manda y fácil de seguir — <b>pero si el director se
        desmaya, se para todo</b>. En la <b>murga</b> nadie dirige: cada uno escucha el bombo y entra cuando le toca.
        Sigue andando aunque falte alguien, pero <b>nadie tiene la foto completa</b> y es más difícil saber por qué
        salió mal.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>Orquestación</th><th>Coreografía</th></tr></thead>
          <tbody>
            <tr><td>Cómo funciona</td><td>Un <b>orquestador</b> llama a cada servicio en orden y maneja los errores</td><td>Cada servicio <b>publica un evento</b> y los interesados reaccionan solos</td></tr>
            <tr><td>Quién conoce el flujo</td><td>El orquestador, <b>en un solo lugar</b></td><td><b>Nadie</b>: está repartido entre todos</td></tr>
            <tr><td>Acoplamiento</td><td>El orquestador conoce a todos los servicios</td><td><b>Mínimo</b>: no se conocen entre sí</td></tr>
            <tr><td>Agregar un paso</td><td>Se modifica <b>el orquestador</b></td><td>Se suscribe un servicio nuevo, <b>sin tocar nada</b></td></tr>
            <tr><td>Depurar</td><td><b>Fácil</b>: hay un log central del flujo</td><td><b>Difícil</b>: hay que juntar trazas de varios</td></tr>
            <tr><td>Punto único de falla</td><td><b>Sí</b>, el orquestador</td><td><b>No</b></td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Qué cambia en la arquitectura si pasás de orquestación a coreografía</b> — que es como lo
        preguntan: desaparece el componente orquestador y aparece un <b>broker de eventos</b> en el centro · las
        llamadas HTTP sincrónicas se convierten en <b>eventos publicados</b> · la consistencia pasa a ser
        <b>eventual</b> · <b>se vuelven obligatorias</b> las trazas distribuidas, porque sin un log central no hay
        otra forma de reconstruir qué pasó · y las compensaciones de la Saga, que antes manejaba el orquestador,
        ahora las dispara cada servicio al recibir un evento de fallo.</p>
        <p><b>Cuándo usás cada una:</b> <b>orquestación</b> si el flujo es largo, tiene muchas condiciones o hay que
        poder explicarlo y auditarlo (un alta con validaciones, un cobro con compensaciones).
        <b>Coreografía</b> si son pocos pasos, independientes entre sí y querés sumar consumidores sin tocar nada
        ("cuando se confirma el pedido, facturar, notificar y actualizar estadísticas").</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>sin modificar el servicio existente</b>" → coreografía ·
        "<b>hay que poder seguir el estado del proceso</b>" → orquestación. Y aparece como pregunta directa en los
        finales: "<b>qué cambios arquitectónicos se producirían al usar coreografía en lugar de orquestación</b>".</p>

        <h2>Outbox y CDC: que el dato y el mensaje no se separen</h2>
        <p><b>Qué es:</b> dos formas de garantizar que, si guardás algo en la base <b>y</b> tenés que avisarlo por un
        mensaje, <b>pasen las dos cosas o ninguna</b>.</p>
        <p><b>Ejemplo:</b> anotar un pedido en el cuaderno y gritarlo a la cocina. Son dos acciones separadas: si lo
        anotás y te distraés antes de gritarlo, <b>la cocina nunca se entera</b>; si lo gritás y después no lo anotás,
        no hay registro. La solución de <b>outbox</b> es tener en el mismo cuaderno una columna <b>"avisado: sí/no"</b>:
        anotás pedido y pendiente de aviso <b>de un solo trazo</b>, y alguien recorre la columna avisando. Imposible
        que uno exista sin el otro.</p>
        <p><b>Cómo funciona el Outbox:</b></p>
        <ol>
          <li>En la <b>misma transacción</b> en que guardás el dato, insertás una fila en una tabla <code>outbox</code> con el mensaje a enviar.</li>
          <li>O se confirman las dos cosas, o no se confirma ninguna: es <b>una sola transacción de base</b>.</li>
          <li>Un proceso aparte lee las filas pendientes del outbox y <b>las publica</b> en el broker.</li>
          <li>Al confirmar la publicación, marca la fila como enviada. Si el proceso se cae, la fila sigue pendiente y se reintenta.</li>
        </ol>
        <p class="mini"><b>CDC</b> (<i>change data capture</i>) es la variante automática: en vez de una tabla outbox,
        una herramienta <b>lee el registro de cambios</b> de la base (el log de transacciones) y publica un evento por
        cada modificación, <b>sin que la aplicación haga nada</b>. Sirve muchísimo para integrar un sistema viejo que
        no podés modificar.</p>
        <p><b>Pros:</b> elimina el caso "se guardó pero no se avisó" <i>(confiabilidad)</i> · no necesita
        transacciones distribuidas, que son caras y frágiles <i>(simplicidad)</i>.</p>
        <p><b>Contras:</b> el mensaje sale <b>un ratito después</b> del commit, no en el mismo instante → se acepta,
        es consistencia eventual · hay que limpiar el outbox y monitorear que no se acumule.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando describas el flujo de una cola y quieras mostrar que
        pensaste el caso borde: "<b>publico con patrón Outbox para que no se pueda guardar la operación sin su
        mensaje</b>". Es una línea y suma.</p>

        <h2>Versionar la API y Expand &amp; Contract</h2>
        <p><b>Qué es:</b> cómo cambiar una API <b>sin romper</b> a los que ya la están usando.</p>
        <p><b>Ejemplo:</b> cambiar la cerradura de un edificio donde hay cincuenta vecinos con llave. No podés cambiarla
        un martes y avisar después. Lo que se hace es poner una cerradura que acepte <b>las dos llaves</b>, repartir
        las nuevas, esperar a que todos cambien, y <b>recién ahí</b> anular las viejas. Esas son las dos fases:
        <b>expandir</b> y después <b>contraer</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Expand:</b> agregás lo nuevo <b>sin sacar</b> lo viejo. Un campo nuevo opcional, una ruta nueva. Los clientes viejos siguen andando igual.</li>
          <li>Los clientes <b>migran a su ritmo</b> al formato nuevo.</li>
          <li><b>Medís</b> quién sigue usando lo viejo (con métricas de uso por versión).</li>
          <li><b>Contract:</b> cuando ya nadie lo usa, <b>recién ahí</b> borrás lo viejo.</li>
        </ol>
        <p class="mini"><b>Qué cambio rompe y qué no:</b> agregar un campo <b>opcional</b> o un endpoint nuevo
        <b>no rompe</b>. Sacar un campo, renombrarlo, cambiarle el tipo o volverlo obligatorio <b>sí rompe</b>. Para
        lo que rompe, se versiona: <code>/v1/estaciones</code> y <code>/v2/estaciones</code> conviviendo un tiempo.</p>
        <p><b>Pros:</b> desplegás sin coordinar con todos los clientes a la vez <i>(modificabilidad, disponibilidad)</i>
        · sirve igual para cambios de <b>esquema de base</b>, que es donde más se usa.</p>
        <p><b>Contras:</b> convivís un tiempo con <b>dos versiones</b>, o sea más código y más pruebas → se mitiga
        poniéndole fecha de baja a la vieja y midiendo el uso.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>sin interrumpir el servicio</b>", "<b>clientes externos que no
        podemos modificar</b>", "<b>app móvil que el usuario puede no actualizar</b>", "<b>migración de datos en
        producción</b>".</p>

        <h2>GraphQL vs. REST</h2>
        <p><b>Qué es:</b> dos formas de diseñar la API. En <b>REST</b> el servidor decide qué te manda; en
        <b>GraphQL</b> el cliente <b>pide exactamente los campos</b> que quiere.</p>
        <p><b>Ejemplo:</b> dos restaurantes. <b>REST</b> es el menú fijo: pedís "plato 3" y viene con guarnición y
        ensalada, te guste o no. Si querés algo de otro plato, hacés <b>otro pedido</b>. <b>GraphQL</b> es el buffet
        por encargo: le decís "milanesa, puré, sin ensalada" y viene <b>un solo plato</b> con exactamente eso.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>En REST hay <b>muchas direcciones</b>, una por recurso: <code>/envios</code>, <code>/clientes/5</code>.</li>
          <li>Si la pantalla necesita datos de tres recursos, el cliente hace <b>tres llamadas</b>. Si sólo quería el nombre, igual le llega todo el resto.</li>
          <li>En GraphQL hay <b>una sola dirección</b>. El cliente manda una consulta describiendo la forma de lo que quiere.</li>
          <li>El servidor la resuelve y devuelve <b>eso y nada más</b>, en una sola ida y vuelta.</li>
        </ol>
        <p><b>Pros de GraphQL:</b> una pantalla se arma con <b>una</b> llamada <i>(performance, sobre todo en móvil)</i>
        · no te llegan campos que no usás <i>(uso de ancho de banda)</i> · el frontend cambia lo que pide <b>sin
        esperar al backend</b> <i>(modificabilidad)</i>.</p>
        <p><b>Contras:</b> <b>la caché es mucho más difícil</b>, porque en REST cada dirección es cacheable y en
        GraphQL todo entra por la misma puerta → se mitiga con caché del lado del servidor · un cliente puede pedir una
        consulta carísima → se mitiga limitando la profundidad y el costo de las consultas.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>la app móvil hace demasiadas llamadas</b>", "<b>distintos
        clientes necesitan distintos datos</b>", "<b>conexiones lentas</b>". Si el enunciado no dice nada de eso,
        <b>REST es la respuesta por defecto</b> y es la que esperan.</p>

        <h1 class="sec">Sección 9 · Estructura: cómo se parte el sistema</h1>

        <h2>Monolito</h2>
        <p><b>Qué es:</b> todo el sistema en <b>un solo programa</b>, que se despliega de una sola vez.</p>
        <p><b>Ejemplo:</b> una casa de un solo ambiente grande: cocina, living y dormitorio sin paredes. Para dos
        personas es <b>lo más práctico</b> del mundo: todo a mano, nada que coordinar. El problema aparece con ocho
        personas viviendo ahí: uno cocina, otro duerme, otro escucha música, y <b>se molestan todo el tiempo</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Todo el código vive en <b>un proyecto</b> y se compila en <b>un paquete</b>.</li>
          <li>Las partes se llaman entre sí <b>con llamadas a funciones</b>, dentro del mismo proceso: cero red, cero demora.</li>
          <li>Hay <b>una sola base de datos</b>, así que una transacción que toca tres tablas es trivial y queda consistente.</li>
          <li>Para escalar, levantás <b>el monolito completo</b> varias veces detrás de un balanceador — sí, un monolito <b>escala horizontalmente</b>.</li>
        </ol>
        <p><b>Pros:</b> simple de desarrollar, probar y desplegar <i>(mantenibilidad al principio)</i> · las llamadas
        internas no pasan por la red <i>(performance)</i> · transacciones consistentes sin esfuerzo
        <i>(consistencia)</i> · <b>mucho más barato de operar</b>: un despliegue, un monitoreo <i>(costo)</i>.</p>
        <p><b>Contras:</b> un cambio chico obliga a <b>desplegar todo</b> → se mitiga con despliegue automatizado y
        buenas pruebas · <b>escalás todo junto</b> aunque sólo una parte esté exigida <i>(uso de recursos)</i> → se
        mitiga separando sólo esa parte más adelante · con muchos equipos se pisan entre ellos → se mitiga con módulos
        bien delimitados.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>equipo chico</b> (hasta ~8 personas), <b>plazo corto</b> (meses),
        <b>dominio todavía poco claro</b>, <b>MVP o primera versión</b>. Es casi siempre <b>la respuesta correcta</b> en
        esos enunciados, y lo que se evalúa es que <b>sepas justificarlo</b>.</p>
        <p><b>Ojo, conecta con:</b> el enunciado típico dice "<b>un grupo de 6 programadores y 4 meses para lanzarlo</b>".
        Ahí la respuesta es <b>monolito modular</b>: con 6 personas y 4 meses, microservicios te comen el plazo en
        infraestructura.</p>

        <h2>Monolito modular</h2>
        <p><b>Qué es:</b> un monolito, pero por dentro dividido en <b>módulos bien separados</b>, cada uno dueño de sus
        tablas.</p>
        <p><b>Ejemplo:</b> la misma casa, pero con <b>paredes y puertas</b>. Sigue siendo una casa —una puerta de
        calle, una factura de luz— pero el que duerme no escucha al que cocina. Y si algún día querés mudar la cocina
        a otro edificio, <b>ya está separada</b>: cortás por la pared que ya existe.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Partís el código por <b>área del negocio</b>, no por capa técnica: <code>envios</code>, <code>clientes</code>, <code>facturacion</code>.</li>
          <li>Cada módulo expone <b>una interfaz pública chica</b> y esconde el resto.</li>
          <li><b>Regla de oro:</b> un módulo <b>no toca las tablas de otro</b>. Si Facturación necesita un dato de Clientes, <b>le pregunta a Clientes</b>.</li>
          <li>Se despliega como <b>uno solo</b>. Si más adelante un módulo necesita escalar aparte, <b>se lo saca</b> y se convierte en servicio.</li>
        </ol>
        <p><b>Pros:</b> la simpleza operativa del monolito <i>(costo)</i> con límites claros <i>(modificabilidad)</i> ·
        es el <b>camino preparado</b> hacia microservicios, si algún día hacen falta <i>(evolutividad)</i>.</p>
        <p><b>Contras:</b> los límites <b>hay que respetarlos a mano</b>, nada te lo impide → se mitiga con revisiones
        de código y verificaciones automáticas de dependencias · sigue siendo un solo despliegue.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> es <b>la respuesta más defendible</b> cuando el enunciado tiene
        equipo chico y plazo corto <b>pero</b> también dice "se espera crecer". Frase: <b>"monolito modular, con límites
        por dominio, para poder extraer servicios después sin reescribir"</b>.</p>

        <h2>Microservicios</h2>
        <p><b>Qué es:</b> partir el sistema en <b>varios programas chicos</b>, cada uno con su propia base de datos y su
        propio despliegue.</p>
        <p><b>Ejemplo:</b> en vez de una casa grande, un <b>barrio de casas chicas</b>. Cada una tiene su cocina, su
        medidor y su llave. Podés refaccionar una <b>sin tocar</b> las otras, y si una se queda sin luz las demás
        siguen. El costo: hay que hacer <b>calles, cañerías y cartel con los nombres</b>, y si dos vecinos necesitan
        hablar, <b>tienen que salir a la calle</b> — ya no es gritar de un cuarto al otro.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Cada servicio es dueño de <b>una capacidad del negocio</b> y de <b>sus propios datos</b>.</li>
          <li>Se hablan <b>por la red</b>: HTTP cuando hace falta la respuesta ya, mensajes cuando no.</li>
          <li>Cada uno se despliega y escala <b>por separado</b>: si Pagos recibe 8 veces más tráfico, escalás Pagos nada más.</li>
          <li>Como no hay una base común, una operación que cruza servicios <b>ya no es una transacción</b>: hay que coordinarla por pasos con compensaciones (una <b>Saga</b>).</li>
        </ol>
        <p class="mini"><b>La regla que no se negocia:</b> <b>una base por servicio</b>. Si dos servicios comparten
        tablas, no son microservicios: son un monolito distribuido, o sea lo <b>peor</b> de los dos mundos — la
        complejidad de la red y el acople del monolito.</p>
        <p><b>Pros:</b> escalás sólo lo que hace falta <i>(escalabilidad, costo)</i> · cada equipo despliega a su ritmo
        <i>(modificabilidad)</i> · la falla queda <b>contenida</b> en un servicio <i>(disponibilidad)</i> · cada uno
        puede usar la tecnología que le conviene <i>(flexibilidad)</i>.</p>
        <p><b>Contras:</b> <b>mucha</b> complejidad operativa: despliegues, monitoreo, trazas, red → se mitiga con
        automatización y observabilidad, que <b>cuestan tiempo del equipo</b> · <b>no hay consistencia inmediata</b>
        entre servicios → se mitiga con Saga y consistencia eventual · la red falla → se mitiga con timeouts,
        reintentos y circuit breaker.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>varios equipos</b> grandes, <b>partes con cargas muy distintas</b>
        ("un servicio recibe 8 veces más pedidos que el resto"), <b>necesidad de desplegar independientemente</b>.
        <b>No</b> lo propongas sólo porque es moderno: si el enunciado dice 6 personas y 4 meses, es la respuesta
        equivocada.</p>

        <h2>SOA</h2>
        <p><b>Qué es:</b> una arquitectura orientada a servicios: el sistema se parte en servicios <b>grandes</b>,
        reutilizables por toda la empresa, que se comunican a través de <b>un bus central</b>.</p>
        <p><b>Ejemplo:</b> una empresa con <b>áreas de servicio compartidas</b> — un departamento de Facturación que
        le factura a toda la compañía, un Recursos Humanos para todos. Y una <b>mesa de entradas central</b> por donde
        pasa todo trámite entre áreas: la mesa traduce formatos, registra y enruta. Es ordenado y evita que cada área
        se arme su propia facturación, pero <b>si la mesa de entradas se traba, se traba la empresa entera</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Se identifican <b>capacidades de negocio</b> grandes y se hace un servicio de cada una, pensado para que lo use <b>cualquiera</b>.</li>
          <li>Los servicios no se llaman directo: todo pasa por un <b>bus</b> (ESB, <i>enterprise service bus</i>).</li>
          <li>El bus <b>traduce formatos</b>, enruta, registra y aplica reglas. Por eso se dice que tiene lógica adentro.</li>
          <li>Suelen <b>compartir la base de datos</b>, a diferencia de los microservicios.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>SOA</th><th>Microservicios</th></tr></thead>
          <tbody>
            <tr><td>Tamaño</td><td>Servicios <b>grandes</b>, por capacidad de la empresa</td><td>Servicios <b>chicos</b>, por contexto acotado</td></tr>
            <tr><td>Comunicación</td><td>Por un <b>bus central con lógica</b></td><td><b>Directa</b> o por mensajes; la inteligencia está en los servicios</td></tr>
            <tr><td>Datos</td><td>Suelen <b>compartir</b> base</td><td><b>Una base por servicio</b>, sin excepción</td></tr>
            <tr><td>Alcance</td><td>Integrar sistemas de <b>toda la empresa</b></td><td>Escalar y desplegar <b>una aplicación</b></td></tr>
          </tbody>
        </table></div>
        <p><b>Pros:</b> evita que cada área reimplemente lo mismo <i>(reutilización)</i> · el bus conecta sistemas
        viejos con nuevos <i>(interoperabilidad)</i> · la gobernanza queda centralizada.</p>
        <p><b>Contras:</b> <b>el bus es punto único de falla y cuello de botella</b> → se mitiga con alta
        disponibilidad, pero el acople queda · al compartir base, un cambio de esquema afecta a varios → se mitiga con
        versionado · los despliegues se coordinan entre equipos <i>(modificabilidad)</i>.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>integrar sistemas existentes de distintas áreas</b>",
        "<b>reutilizar servicios en varios productos</b>", "<b>ERP y sistemas legados</b>". Si el enunciado habla de
        <b>una</b> aplicación que tiene que escalar, la respuesta no es SOA.</p>

        <h2>Service Registry (registro de servicios)</h2>
        <p><b>Qué es:</b> una libreta donde cada instancia se <b>anota al arrancar</b>, para que las demás sepan
        dónde encontrarla sin tener las direcciones escritas a mano.</p>
        <p><b>Ejemplo:</b> la cartelera de un consultorio médico. Los médicos no tienen consultorio fijo: al llegar,
        cada uno <b>se anota</b> en la cartelera con el número de sala donde está hoy. El paciente mira la cartelera,
        no una lista impresa el año pasado. Si un médico falta, su línea desaparece y nadie lo manda a una sala
        vacía.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Cada instancia, al arrancar, <b>se registra</b> con su dirección y puerto en el registro (Eureka, Consul).</li>
          <li>Manda cada tanto una señal de vida; si deja de mandarla, el registro <b>la da de baja</b>.</li>
          <li>El API Gateway —o el propio cliente— <b>consulta el registro</b> para saber qué instancias hay vivas.</li>
          <li>Elige una y le manda el pedido. El <b>balanceo lo hace el gateway o el cliente</b>, no necesariamente un balanceador aparte.</li>
        </ol>
        <p><b>Pros:</b> las instancias se suman y se quitan <b>sin reconfigurar nada</b> <i>(escalabilidad)</i> · las
        caídas se detectan solas <i>(disponibilidad)</i> · nadie tiene direcciones fijas escritas
        <i>(mantenibilidad)</i>.</p>
        <p><b>Contras:</b> es <b>otro componente</b> que puede caerse → se mitiga replicándolo y cacheando el
        registro en cada cliente · agrega complejidad que un sistema chico no necesita.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>si en el diagrama proponés microservicios, va el Service
        Registry.</b> Es lo que la cátedra espera ver y casi nadie dibuja. Y el matiz que suma: con microservicios,
        <b>si además dibujás un balanceador tenés que justificarlo</b>, porque el balanceo lo puede hacer el gateway
        consultando el registro. El <b>balanceador delante de N instancias</b> es el dibujo del <b>monolito
        modular</b>.</p>

        <h2>API Gateway</h2>
        <p><b>Qué es:</b> una <b>única puerta de entrada</b> delante de todos tus servicios.</p>
        <p><b>Ejemplo:</b> la recepción de un hospital. No entrás a buscar al traumatólogo por tu cuenta: vas a
        recepción, te identificás, y te mandan al consultorio que corresponde. Si mañana mueven traumatología al tercer
        piso, <b>vos seguís yendo a la misma recepción</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El cliente le habla <b>sólo al gateway</b>. No conoce las direcciones internas.</li>
          <li>El gateway <b>valida el token</b> una sola vez y recién entonces reenvía el pedido.</li>
          <li>Reenvía al servicio que corresponde según la dirección: <code>/envios/...</code> va a Envíos.</li>
          <li>De paso hace lo que es igual para todos: limitar la cantidad de pedidos por cliente (<i>rate limiting</i>), registrar, terminar el HTTPS.</li>
        </ol>
        <p><b>Pros:</b> el cliente ve <b>una sola API</b> aunque atrás haya diez servicios <i>(usabilidad,
        modificabilidad)</i> · la seguridad y los límites se aplican <b>en un lugar</b> <i>(seguridad)</i> · podés mover
        o partir servicios sin que el cliente note <i>(modificabilidad)</i>.</p>
        <p><b>Contras:</b> es <b>el</b> punto por donde pasa todo, así que es punto único de falla → se mitiga con
        varias instancias detrás de un balanceador · si le metés lógica de negocio adentro, se convierte en un monolito
        nuevo → se mitiga dejándolo <b>sólo</b> para lo transversal.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>siempre que dibujes más de un servicio</b>. En el diagrama de
        despliegue va entre el balanceador y los servicios, y es donde se valida el JWT.</p>

        <h1 class="sec">Sección 10 · Clientes: qué corre en la máquina del usuario</h1>

        <h2>Cliente liviano</h2>
        <p><b>Qué es:</b> el navegador <b>no piensa</b>: el servidor arma la página entera y la manda hecha.</p>
        <p><b>Ejemplo:</b> la tele por aire. El televisor no decide nada: recibe la imagen ya armada y la muestra. Si
        cambian la programación, <b>no hay que tocar el televisor</b>. Y si se corta la señal, no ves nada.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El usuario pide una dirección.</li>
          <li>El servidor consulta la base, <b>arma el HTML completo</b> con los datos adentro y lo manda.</li>
          <li>El navegador sólo lo dibuja.</li>
          <li>El usuario hace clic en algo → <b>vuelve a pedir la página entera</b> y la pantalla parpadea.</li>
        </ol>
        <p><b>Pros:</b> andan en cualquier dispositivo, hasta uno viejo <i>(portabilidad)</i> · nada que instalar ni
        actualizar en el cliente <i>(mantenibilidad)</i> · el código no queda expuesto <i>(seguridad)</i>.</p>
        <p><b>Contras:</b> <b>cada clic es un viaje al servidor</b>, así que se siente lento <i>(performance,
        usabilidad)</i> → se mitiga cacheando y pidiendo sólo pedacitos de página · <b>todo</b> el trabajo lo hace el
        servidor <i>(uso de recursos)</i> · no anda sin conexión.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>uso administrativo interno</b>", "<b>pantallas tipo formulario y
        listado</b>", "<b>equipos viejos</b>", "<b>poco tiempo de desarrollo</b>".</p>

        <h2>Cliente liviano desacoplado</h2>
        <p><b>Qué es:</b> el servidor sigue armando la página, pero los datos ya <b>no están pegados</b> al HTML: se
        piden a una API aparte.</p>
        <p><b>Ejemplo:</b> el diario de papel con <b>un código QR</b> en cada nota. La hoja llega impresa (liviana),
        pero el precio del dólar lo trae el QR, en vivo. Si cambia el precio, <b>no hay que reimprimir el diario</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El servidor manda la página <b>sin los datos</b>, o con los básicos.</li>
          <li>Una vez cargada, el navegador le pide los datos a la <b>API</b> con un pedido chico en segundo plano.</li>
          <li>Al llegar, actualiza <b>sólo ese pedacito</b> de la pantalla: la página no se recarga.</li>
          <li>La misma API la puede usar después la app móvil.</li>
        </ol>
        <p><b>Pros:</b> la pantalla no parpadea en cada acción <i>(usabilidad)</i> · <b>la API queda reutilizable</b>
        para web, móvil y terceros <i>(reutilización, interoperabilidad)</i> · se puede cambiar el frontend sin tocar el
        backend <i>(modificabilidad)</i>.</p>
        <p><b>Contras:</b> hay <b>dos cosas</b> para desarrollar y versionar → se mitiga con un contrato de API claro ·
        más pedidos chicos al servidor → se mitiga con caché.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>web y app móvil</b>", "<b>la misma funcionalidad por varios
        canales</b>". Es el <b>punto medio</b> y casi siempre la respuesta más defendible.</p>

        <h2>Cliente pesado y SPA</h2>
        <p><b>Qué es:</b> la lógica de la interfaz corre <b>en el navegador</b>. La página se carga <b>una vez</b> y
        después sólo viajan datos. Eso es una <b>SPA</b> (aplicación de una sola página).</p>
        <p><b>Ejemplo:</b> Netflix en el celular versus la tele por aire. La app se instala una vez; después cambiás de
        sección y <b>responde al toque</b>, porque el que arma la pantalla está <b>en tu teléfono</b>. Sólo baja el
        contenido, no la app entera.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>La primera carga baja <b>todo el programa de la interfaz</b> (JavaScript). Esa primera vez <b>tarda</b>.</li>
          <li>A partir de ahí, el navegador <b>dibuja las pantallas solo</b>: cambiar de sección no pide HTML nuevo.</li>
          <li>Cuando necesita datos, llama a la API y recibe <b>JSON</b>, no páginas.</li>
          <li>El servidor <b>sólo</b> expone datos y aplica las reglas del negocio.</li>
        </ol>
        <p class="mini"><b>La aclaración que vale puntos:</b> que la lógica de <b>interfaz</b> esté en el cliente
        <b>no</b> quiere decir que las <b>reglas del negocio</b> estén ahí. Todo lo que importa se <b>revalida en el
        servidor</b>: el cliente se puede modificar desde la consola del navegador. Validar en el cliente es para
        comodidad; validar en el servidor es por seguridad.</p>
        <p><b>Pros:</b> se siente como una aplicación de escritorio <i>(usabilidad)</i> · el servidor manda <b>menos
        datos</b> porque no arma HTML <i>(uso de recursos)</i> · se puede preparar para andar sin conexión
        <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> la <b>primera carga es pesada</b> <i>(performance)</i> → se mitiga partiendo el código y
        cargando por partes · no la indexan bien los buscadores → se mitiga renderizando en el servidor la primera
        pantalla · depende del dispositivo del usuario <i>(portabilidad)</i>.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>mucha interacción</b>", "<b>tableros que se actualizan</b>",
        "<b>mapas</b>", "<b>el operador trabaja 8 horas en la misma pantalla</b>".</p>

        <h2>App nativa, híbrida y PWA</h2>
        <p><b>Qué es:</b> tres formas de llegar al celular. <b>Nativa</b>: escrita para ese sistema. <b>Híbrida</b>:
        una web empaquetada como app. <b>PWA</b>: una web que se puede "instalar" desde el navegador.</p>
        <p><b>Ejemplo:</b> tres formas de tener música en casa. <b>Nativa</b> = equipo de audio instalado y cableado:
        suena perfecto y aprovecha todo, pero lo instalás para <b>esa</b> casa. <b>Híbrida</b> = parlante bluetooth:
        suena bien, lo llevás a cualquier casa, pero no aprovecha la acústica. <b>PWA</b> = poner la radio online en
        favoritos: no instalaste nada, abre al toque, y si no hay internet escuchás lo que quedó guardado.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Nativa:</b> un código <b>por sistema</b> (uno para Android, otro para iPhone). Acceso total a cámara, GPS, notificaciones, sensores.</li>
          <li><b>Híbrida:</b> <b>un</b> código web metido en una cáscara que se publica en las tiendas, con un puente para llegar al hardware.</li>
          <li><b>PWA:</b> es un sitio web con dos agregados: un archivo que dice cómo se llama y qué ícono tiene, y un <b>trabajador en segundo plano</b> que guarda archivos para que ande sin conexión.</li>
          <li>Nativa e híbrida pasan por <b>revisión de la tienda</b> para actualizarse; la PWA se actualiza <b>sola</b>, como cualquier web.</li>
        </ol>
        <p><b>Pros:</b> nativa → máximo rendimiento y acceso al hardware <i>(performance)</i> · híbrida → un solo
        equipo para las dos plataformas <i>(costo)</i> · PWA → sin tiendas, sin instalación, se actualiza al instante
        <i>(mantenibilidad, costo)</i>.</p>
        <p><b>Contras:</b> nativa → <b>el doble de trabajo</b> y de mantenimiento <i>(costo)</i> → se mitiga sólo si el
        hardware es indispensable · híbrida → se siente un poco menos fluida → se mitiga con pantallas simples ·
        PWA → acceso limitado al hardware y soporte desparejo en iPhone → se mitiga si no necesita sensores raros.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> si el enunciado habla de <b>cámara, GPS en segundo plano, lector de
        código de barras o notificaciones</b> → nativa o híbrida. Si habla de "<b>que el repartidor pueda trabajar en
        zonas sin señal</b>" → <b>offline</b>, con PWA o app con base local.</p>

        <h2>Trabajo sin conexión (offline)</h2>
        <p><b>Qué es:</b> que la app <b>siga funcionando</b> sin internet y sincronice cuando vuelva.</p>
        <p><b>Ejemplo:</b> el anotador del mozo en un salón sin señal. Toma los pedidos en papel igual, y cuando
        vuelve a la caja los <b>carga todos juntos</b>. Mientras tanto no está detenido. El riesgo: si otro mozo
        tomó la misma mesa, al cargar hay que <b>resolver cuál vale</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>La app guarda los datos que necesita en una <b>base local</b> del dispositivo.</li>
          <li>Sin conexión, trabaja contra esa base y <b>anota en una fila</b> todo lo que hay que mandar después.</li>
          <li>Cuando vuelve la señal, manda los cambios pendientes <b>en orden</b>. Como puede reintentar, cada cambio lleva una <b>clave única</b>: idempotencia otra vez.</li>
          <li>Si el mismo dato se cambió de los dos lados, hay <b>conflicto</b>, y hay que tener una regla: gana el último, gana el servidor, o se le pregunta al usuario.</li>
        </ol>
        <p><b>Pros:</b> el trabajo no se detiene donde no hay señal <i>(disponibilidad)</i> · responde al instante
        porque lee local <i>(performance)</i>.</p>
        <p><b>Contras:</b> los <b>conflictos</b> son el problema difícil → se mitiga con una regla explícita y
        marca de tiempo por registro · hay datos sensibles <b>guardados en el dispositivo</b> → se mitiga cifrándolos y
        guardando sólo lo necesario.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>zonas rurales</b>", "<b>el inspector recorre lugares sin
        cobertura</b>", "<b>el repartidor entra a sótanos</b>".</p>

        <h2>Qué atributo aporta cada tipo de cliente (tabla de referencia)</h2>
        <p><b>Qué es:</b> cuando el parcial pide "elegí el tipo de cliente y justifique con atributos de calidad
        (defínalos)", esto es lo primero que tenés que tener resuelto: <b>qué atributo gana con cada opción</b>, en
        una frase, para no quedarte en blanco armando la definición en el momento.</p>
        <p><b>Cómo se usa esta tabla:</b> elegís el tipo de cliente que mejor encaja con lo que describe el
        enunciado y después vas a la fila: ahí tenés 2 o 3 atributos ya definidos y la <b>evidencia típica</b> que
        los dispara, lista para adaptar a tu caso.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Cliente</th><th>Atributo (definición en una frase)</th><th>Por qué, el mecanismo concreto</th></tr></thead>
          <tbody>
            <tr><td rowspan="2"><b>Liviano</b><br/>(HTML armado en el servidor)</td><td><b>Portabilidad</b> — corre en cualquier dispositivo, hasta uno viejo</td><td>El navegador sólo dibuja lo que ya le llega armado: no necesita procesar nada pesado</td></tr>
            <tr><td><b>Seguridad</b> — la lógica no queda expuesta en el cliente</td><td>Todo el código de negocio vive en el servidor; en el navegador no hay nada que un usuario pueda leer o alterar</td></tr>
            <tr><td rowspan="2"><b>Liviano desacoplado</b><br/>(HTML del servidor + API aparte)</td><td><b>Reutilización / interoperabilidad</b> — la misma API sirve a varios canales</td><td>La API queda expuesta aparte de la vista; mañana una app o un tercero la puede consumir sin tocar nada</td></tr>
            <tr><td><b>Modificabilidad</b> — cambiás un canal sin tocar el otro</td><td>Vista y lógica de datos están separadas por un contrato de API estable</td></tr>
            <tr><td rowspan="2"><b>Pesado / SPA</b><br/>(JS arma la vista en el navegador)</td><td><b>Usabilidad</b> — la experiencia es más fluida con uso intensivo</td><td>Actualiza sólo la parte que cambió, sin recargar la página completa en cada clic</td></tr>
            <tr><td><b>Escalabilidad</b> — se atienden más usuarios sin agregar recursos al servidor</td><td>El armado de la vista lo paga <b>el navegador del usuario</b>, no tu servidor</td></tr>
            <tr><td><b>Nativa</b><br/>(un código por plataforma)</td><td><b>Performance</b> y <b>acceso al hardware</b> — usa cámara, Bluetooth o GPS al límite</td><td>Habla directo con el sistema operativo, sin una capa intermedia que agregue demora</td></tr>
            <tr><td rowspan="2"><b>Híbrida</b><br/>(un código para Android e iOS)</td><td><b>Portabilidad</b> — una sola base de código corre en las dos plataformas</td><td>Se compila una vez y se empaqueta para los dos sistemas, en vez de mantener dos proyectos</td></tr>
            <tr><td><b>Mantenibilidad</b> — un solo equipo la sostiene</td><td>Un cambio se escribe una vez; los plugins dan acceso a cámara, almacenamiento local y notificaciones sin reescribir nada por plataforma</td></tr>
            <tr><td><b>PWA</b><br/>(web "instalable")</td><td><b>Mantenibilidad</b> — se actualiza sola, como cualquier web</td><td>No pasa por tiendas de aplicaciones ni por revisión: el cambio es efectivo apenas se publica</td></tr>
            <tr><td><b>Offline-first</b><br/>(cualquier cliente, con base local)</td><td><b>Disponibilidad</b> — opera aunque no haya señal</td><td>Guarda en una base local y <b>sincroniza después</b>; las operaciones reenviadas deben ser <b>idempotentes</b> (clave generada en el dispositivo) para no duplicar nada</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>El error que más resta:</b> nombrar el atributo sin el mecanismo. "Es más escalable"
        no dice nada; <b>"el armado de la vista lo paga el navegador, no el servidor"</b> sí. El mecanismo es lo que
        demuestra que entendiste, no sólo que memorizaste el nombre.</p>
        <p class="mini"><b>Y el aviso que suele regalar medio punto:</b> cuando el enunciado dice "uso administrativo
        interno" o "panel de operadores", <b>no hace falta SEO</b> — así que esa es una desventaja del cliente
        pesado que acá <b>no aplica</b>, y conviene decirlo: muestra que pensaste el trade-off y no sólo lo copiaste.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cada vez que haya que elegir un tipo de cliente y "justificar con
        atributos de calidad (defínalos)" — es prácticamente literal en los dos parciales de 2026.</p>

        <h1 class="sec">Sección 11 · Seguridad: quién es y qué puede hacer</h1>

        <h2>Autenticación vs. autorización</h2>
        <p><b>Qué es:</b> <b>autenticación</b> es probar <b>quién sos</b>; <b>autorización</b> es decidir <b>qué podés
        hacer</b>. Son dos preguntas distintas y van una después de la otra.</p>
        <p><b>Ejemplo:</b> entrar a un recital. En la puerta miran tu DNI: <b>autenticación</b>, sos vos. Después miran
        tu entrada: si es platea no pasás al camarín, aunque tu DNI esté perfecto: <b>autorización</b>. Estar
        identificado <b>no</b> es tener permiso.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El usuario manda usuario y contraseña (o un segundo factor, como un código al celular).</li>
          <li>El servidor verifica y, si está bien, le da una <b>credencial</b>: una sesión o un token. <b>Ahí termina la autenticación.</b></li>
          <li>En cada pedido, el servidor lee la credencial y mira <b>qué rol</b> tiene esa persona.</li>
          <li>Compara el rol con lo que pide y <b>deja o no deja</b>. Si no deja, contesta <b>403</b>; si no sabe quién es, <b>401</b>.</li>
        </ol>
        <p class="mini"><b>El error típico que buscan:</b> esconder el botón de "eliminar" en la pantalla <b>no es
        autorización</b>. El permiso se verifica <b>en el servidor</b>, en cada pedido: cualquiera puede llamar a la
        API sin pasar por tu pantalla.</p>
        <p><b>Pros:</b> separar las dos cosas permite cambiar los permisos sin tocar el login <i>(modificabilidad)</i> ·
        con roles, el control queda en un solo lugar <i>(seguridad)</i>.</p>
        <p><b>Contras:</b> hay que verificar el permiso en <b>cada</b> endpoint y es fácil olvidarse uno → se mitiga
        negando por defecto y permitiendo sólo lo declarado.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado lista <b>tipos de usuario</b> ("administrador,
        operador, cliente, técnico"). Eso es autorización por roles, y <b>en el modelo de datos</b> son las tablas
        <code>usuario</code>, <code>rol</code> y <code>permiso</code>.</p>

        <h2>Contraseñas: hash, no cifrado</h2>
        <p><b>Qué es:</b> las contraseñas <b>no se guardan</b>. Se guarda un resultado del que <b>no se puede
        volver</b> a la contraseña: eso es un <b>hash</b>.</p>
        <p><b>Ejemplo:</b> una licuadora. Metés frutas y sale un licuado: siempre <b>el mismo licuado</b> para las
        mismas frutas, pero <b>nadie puede</b> sacar las frutas de vuelta del licuado. Para verificar no hace falta
        destilarlo: licuás lo que te trajeron y comparás si <b>sale igual</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El usuario elige una contraseña.</li>
          <li>El sistema le agrega un texto aleatorio distinto para cada usuario, llamado <b>sal</b> (<i>salt</i>), y le aplica el hash.</li>
          <li>Guarda <b>el hash y la sal</b>. La contraseña original <b>no queda en ningún lado</b>.</li>
          <li>En el próximo login repite la cuenta con la misma sal y <b>compara los hashes</b>.</li>
        </ol>
        <p class="mini"><b>Las dos cosas que preguntan:</b> (1) <b>cifrar</b> es reversible con la clave; <b>hashear</b>
        no es reversible — por eso una contraseña se hashea y un dato que necesitás leer después se cifra. (2) La
        <b>sal</b> existe para que dos personas con la misma contraseña <b>no tengan el mismo hash</b>, y para que no
        sirva una tabla de hashes ya calculados. Los algoritmos que se usan son <b>bcrypt o Argon2</b>, que son
        <b>lentos a propósito</b>; MD5 y SHA-1 están <b>descartados</b>.</p>
        <p><b>Pros:</b> si te roban la base, <b>no se llevan las contraseñas</b> <i>(seguridad)</i> · ni el propio
        administrador las puede ver <i>(privacidad)</i>.</p>
        <p><b>Contras:</b> no se puede "recuperar" una contraseña, sólo <b>resetearla</b> → se mitiga con un enlace de
        reseteo que vence · el hash lento consume procesador en cada login <i>(performance)</i> → es el costo
        aceptado.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cada vez que el modelo de datos tenga una tabla de usuarios. El
        campo se llama <code>password_hash</code>, nunca <code>password</code>.</p>

        <h2>HTTPS y TLS: cifrado en tránsito</h2>
        <p><b>Qué es:</b> que los datos viajen <b>cifrados</b> entre el navegador y el servidor, para que nadie en el
        camino los lea ni los cambie.</p>
        <p><b>Ejemplo:</b> mandar una carta en un <b>sobre lacrado</b> en vez de una postal. El cartero la lleva igual,
        pero no puede leerla ni tacharle una palabra sin que se note. Y el <b>sello de la empresa</b> en el sobre te
        dice que es de quien dice ser.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El navegador se conecta y el servidor le manda su <b>certificado</b>, firmado por una autoridad en la que el navegador confía.</li>
          <li>El navegador verifica esa firma. Si no cierra, muestra la advertencia roja.</li>
          <li>Se ponen de acuerdo en una <b>clave de sesión</b> única para esta conversación: eso es el <b>handshake</b>.</li>
          <li>De ahí en más, todo lo que viaja va cifrado con esa clave: dirección, cabeceras, cuerpo, cookies.</li>
        </ol>
        <p class="mini"><b>Los tres estados de un dato, que es como conviene ordenarlo:</b> <b>en tránsito</b> (viajando
        → TLS/HTTPS) · <b>en reposo</b> (guardado en disco o en la base → cifrado de disco o de columna) · <b>en uso</b>
        (en memoria del programa, el más difícil de proteger).</p>
        <p><b>Pros:</b> nadie en el camino lee ni modifica <i>(confidencialidad, integridad)</i> · confirma que el
        servidor es el verdadero <i>(autenticidad)</i>.</p>
        <p><b>Contras:</b> cuesta un poco de procesador y un saludo inicial extra <i>(performance)</i> → se mitiga
        reusando conexiones y terminando el TLS en el balanceador · los certificados <b>vencen</b> y si te olvidás se
        cae el sitio → se mitiga con renovación automática.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> siempre. En el diagrama, el conector del usuario al balanceador se
        rotula <b>HTTPS (443)</b>; de ahí para adentro puede ir HTTP en la red privada.</p>

        <h2>Firma digital</h2>
        <p><b>Qué es:</b> un sello que prueba <b>quién</b> generó un dato y que <b>nadie lo tocó</b> después. No lo
        esconde: lo certifica.</p>
        <p><b>Ejemplo:</b> el sello y la firma de un escribano en un papel. Cualquiera <b>puede leerlo</b> —no está en
        clave— pero si alguien le cambia un número, la firma <b>ya no corresponde</b> y se descubre.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El emisor tiene <b>dos claves</b>: una <b>privada</b>, que no muestra a nadie, y una <b>pública</b>, que reparte.</li>
          <li>Hashea el contenido y cifra ese hash con <b>su clave privada</b>: eso es la firma, que viaja pegada al dato.</li>
          <li>El receptor descifra la firma con la <b>clave pública</b> del emisor y le da un hash.</li>
          <li>Hashea por su cuenta el contenido que recibió: si los dos hashes <b>coinciden</b>, el dato es auténtico y está intacto.</li>
        </ol>
        <p><b>Pros:</b> integridad y autoría comprobables <i>(seguridad)</i> · el que verifica <b>no necesita</b>
        ninguna clave secreta, le basta la pública <i>(escalabilidad: así funciona el JWT)</i>.</p>
        <p><b>Contras:</b> <b>no oculta nada</b>: si el contenido es sensible, además hay que cifrarlo · si se filtra
        la clave privada, se puede firmar en tu nombre → se mitiga rotando claves y guardándolas en un almacén de
        secretos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>validar que el webhook viene de quien dice</b>", "<b>el token no
        se puede falsificar</b>", "<b>comprobante no repudiable</b>".</p>

        <h2>Las tres propiedades y los riesgos clásicos</h2>
        <p><b>Qué es:</b> todo lo de seguridad se ordena en tres palabras: <b>confidencialidad</b> (que no lo vea quien
        no debe), <b>integridad</b> (que no lo cambie quien no debe) y <b>disponibilidad</b> (que esté cuando se lo
        necesita).</p>
        <p><b>Ejemplo:</b> una caja fuerte en un banco. <b>Confidencialidad</b>: nadie ve qué hay adentro.
        <b>Integridad</b>: nadie te cambia un fajo por papeles. <b>Disponibilidad</b>: el banco abre y podés sacar tu
        plata. Si falla cualquiera de las tres, el banco no sirve — aunque las otras dos estén perfectas.</p>
        <p><b>Los cuatro riesgos que aparecen en los enunciados:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Riesgo</th><th>Qué es, en criollo</th><th>Cómo se evita</th></tr></thead>
          <tbody>
            <tr><td><b>Inyección SQL</b></td><td>El atacante escribe en un campo del formulario algo que el sistema termina ejecutando como consulta a la base.</td><td><b>Consultas con parámetros</b> (nunca armar el SQL pegando texto). El ORM ya lo hace solo.</td></tr>
            <tr><td><b>XSS</b></td><td>El atacante guarda código en un campo (un comentario, por ejemplo) y se ejecuta en el navegador de otro usuario.</td><td><b>Escapar</b> todo lo que se muestra: tratarlo como texto, no como código.</td></tr>
            <tr><td><b>Fuerza bruta</b></td><td>Probar contraseñas hasta que una pegue.</td><td><b>Limitar intentos</b> por IP y por cuenta, hash lento, segundo factor.</td></tr>
            <tr><td><b>Saturación (DoS)</b></td><td>Mandar tantos pedidos que el servicio deje de atender a los usuarios reales.</td><td><b>Límite de pedidos</b> en el gateway, CDN que absorbe en el borde, autoescalado.</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>datos personales y médicos</b>", "<b>datos sensibles</b>",
        "<b>normativa de protección de datos</b>". La respuesta completa tiene <b>cuatro patas</b>: cifrado en tránsito
        (HTTPS) + cifrado en reposo + control de acceso por roles + <b>registro de auditoría</b> de quién vio o cambió
        qué.</p>
        <p><b>Ojo, conecta con:</b> los enunciados de salud —historia clínica, PetGuardian— piden exactamente eso, y
        el <b>registro de auditoría</b> es la parte que casi todos se olvidan: es una tabla con usuario, acción,
        entidad, fecha y dato anterior.</p>

        <h1 class="sec">Sección 12 · Observabilidad: saber qué está pasando</h1>

        <h2>Métricas</h2>
        <p><b>Qué es:</b> <b>números</b> medidos cada cierto tiempo, para ver cómo viene el sistema.</p>
        <p><b>Ejemplo:</b> el tablero del auto. La aguja de la nafta y el velocímetro no te explican <b>nada</b> de por
        qué pasa lo que pasa, pero te dicen al instante <b>si algo está mal</b>: 140 km/h o la nafta en reserva. Son
        pocos números y los mirás de un vistazo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Cada componente <b>cuenta cosas</b>: pedidos atendidos, errores, milisegundos que tardó, memoria usada.</li>
          <li>Cada tanto —cada 15 segundos, por ejemplo— esos números se guardan con <b>la hora</b>.</li>
          <li>Un tablero los grafica en el tiempo, y ahí ves <b>tendencias</b>: "a las 20:00 siempre sube".</li>
          <li>Si un número cruza un umbral, se dispara una <b>alerta</b>.</li>
        </ol>
        <p class="mini"><b>Cómo se lee una tabla de métricas en el parcial (esto lo preguntan):</b> casi nunca
        interesa el <b>promedio</b>, porque esconde lo malo. Interesan los <b>percentiles</b>: el <b>p95</b> es el
        tiempo que no supera el 95% de los pedidos. Si el promedio es 200 ms y el p95 es 4 s, <b>uno de cada veinte
        usuarios está esperando 4 segundos</b> — y ése es el que se queja. La frase para escribir: <b>"el promedio está
        bien pero la cola de la distribución está mal; hay que mirar p95 y p99"</b>.</p>
        <p><b>Pros:</b> ocupan muy poco y se guardan mucho tiempo <i>(costo)</i> · sirven para alertar automáticamente
        <i>(disponibilidad)</i> · son la base del autoescalado <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> te dicen <b>que</b> algo está mal, <b>no por qué</b> → se mitiga con logs y trazas, que son
        lo que viene abajo · demasiadas métricas marean → se mitiga empezando por las cuatro señales doradas.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>medir el rendimiento</b>", "<b>detectar problemas antes que el
        usuario</b>", "<b>cumplir el SLA</b>".</p>

        <h2>Logs</h2>
        <p><b>Qué es:</b> el <b>registro escrito</b> de lo que fue pasando, evento por evento, con fecha y hora.</p>
        <p><b>Ejemplo:</b> el cuaderno de guardia de un portero. "22:14 — entró el del 3B. 22:40 — se cortó la luz del
        ascensor." Cuando algo sale mal, vas al cuaderno y <b>reconstruís la noche</b>. No te sirve para saber "cómo
        viene el mes" — eso son las métricas — pero sí para entender <b>ese</b> incidente.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El programa escribe una línea cada vez que pasa algo relevante, con un <b>nivel</b>: INFO, WARN, ERROR.</li>
          <li>Esas líneas se mandan a un lugar <b>central</b>, no se quedan en el disco de cada instancia — con diez instancias, buscar a mano es imposible.</li>
          <li>Cada línea lleva un <b>identificador de pedido</b>, para poder juntar todas las de un mismo caso.</li>
          <li>Cuando hay un problema, buscás por ese identificador y leés <b>la historia completa</b>.</li>
        </ol>
        <p class="mini"><b>Dos reglas:</b> (1) <b>logs estructurados</b>, o sea en formato de datos (JSON) y no texto
        libre, así se pueden filtrar; (2) <b>nunca</b> loguear contraseñas, tokens, tarjetas ni datos personales — un
        log es un archivo que mucha gente puede leer.</p>
        <p><b>Pros:</b> es lo que te permite entender <b>qué pasó exactamente</b> <i>(mantenibilidad,
        diagnosticabilidad)</i> · sirve como evidencia de auditoría <i>(seguridad)</i>.</p>
        <p><b>Contras:</b> <b>ocupan muchísimo</b> y cuestan plata → se mitiga con retención corta (30 días) y
        guardando sólo lo útil · si están desparramados por instancia, no sirven → se mitiga centralizándolos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>auditoría</b>", "<b>diagnosticar fallas</b>", "<b>saber quién
        hizo qué</b>".</p>

        <h2>Trazas distribuidas</h2>
        <p><b>Qué es:</b> seguir <b>un pedido</b> por todos los servicios que atravesó, viendo cuánto tardó en cada uno.</p>
        <p><b>Ejemplo:</b> el seguimiento de un paquete. No dice sólo "demoró 5 días": dice <b>dónde</b> demoró —
        2 horas en el depósito, 4 días en la aduana, 1 hora en reparto. Sin eso, sabés que tardó pero no a quién
        reclamarle. Con eso, el culpable es evidente.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Cuando entra un pedido, el gateway le pone un <b>identificador único de traza</b>.</li>
          <li>Ese identificador <b>viaja</b> en las cabeceras a cada servicio que se llame después, y también en los mensajes que van por la cola.</li>
          <li>Cada servicio registra su <b>tramo</b> (<i>span</i>): cuándo empezó, cuándo terminó, si falló.</li>
          <li>La herramienta junta todos los tramos con el mismo identificador y dibuja una <b>cascada</b>, donde se ve de un golpe cuál se comió el tiempo.</li>
        </ol>
        <p><b>Pros:</b> encuentra el <b>cuello de botella real</b> en lugar de adivinarlo <i>(performance,
        diagnosticabilidad)</i> · muestra el mapa de dependencias de verdad entre servicios.</p>
        <p><b>Contras:</b> hay que <b>instrumentar</b> todos los servicios y que todos propaguen el identificador → se
        mitiga con una biblioteca común tipo OpenTelemetry · trazar el 100% del tráfico es caro → se mitiga
        <b>muestreando</b> (1 de cada 100) y guardando siempre las que fallaron.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>es la respuesta</b> a "la latencia es alta pero los tres
        componentes escalan bien" y a "no sabemos dónde se está perdiendo el tiempo". Si hay microservicios, las trazas
        <b>no son opcionales</b>.</p>
        <p><b>Ojo, conecta con:</b> el final que plantea que todo escala bien y la latencia sigue alta: la respuesta
        empieza por <b>trazas distribuidas para ubicar el tramo lento</b>, y recién entonces se decide si es caché,
        réplica o índice.</p>

        <h2>Las cuatro señales doradas</h2>
        <p><b>Qué es:</b> las cuatro cosas que conviene mirar primero en cualquier servicio: <b>latencia</b>,
        <b>tráfico</b>, <b>errores</b> y <b>saturación</b>.</p>
        <p><b>Ejemplo:</b> evaluar un restaurante en cuatro números. <b>Latencia</b>: cuánto tarda en salir un plato.
        <b>Tráfico</b>: cuántos comensales por hora. <b>Errores</b>: cuántos platos vuelven a la cocina.
        <b>Saturación</b>: qué tan lleno está el salón — si está al 95%, <b>vas a tener problemas en un rato</b> aunque
        ahora todo salga bien. Las primeras tres te dicen cómo estás; la cuarta te <b>avisa antes</b>.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Señal</th><th>Qué mide</th><th>Qué mirar</th></tr></thead>
          <tbody>
            <tr><td><b>Latencia</b></td><td>Cuánto tarda en responder</td><td><b>p95 y p99</b>, no el promedio. Y separar la latencia de los pedidos que <b>fallaron</b>: un error instantáneo baja el promedio y te engaña.</td></tr>
            <tr><td><b>Tráfico</b></td><td>Cuánta demanda llega</td><td>Pedidos por segundo. Sirve para ver si el problema es más carga o el sistema mismo.</td></tr>
            <tr><td><b>Errores</b></td><td>Qué proporción falla</td><td>Porcentaje de respuestas 5xx. Es <b>la</b> métrica de confiabilidad.</td></tr>
            <tr><td><b>Saturación</b></td><td>Qué tan al límite están los recursos</td><td>Procesador, memoria, conexiones a la base libres, <b>largo de la cola</b>. Es la que <b>predice</b>.</td></tr>
          </tbody>
        </table></div>
        <p><b>Pros:</b> cuatro números cubren casi todo <i>(simplicidad)</i> · son comparables entre servicios
        distintos <i>(operabilidad)</i>.</p>
        <p><b>Contras:</b> no alcanzan para <b>métricas del negocio</b> (pedidos confirmados, plata facturada) → se
        mitiga agregando dos o tres propias · no explican la causa → se mitiga con logs y trazas.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando piden "<b>qué métricas monitorearía</b>". Contestás las
        cuatro, <b>con el umbral</b>, y agregás una del negocio.</p>

        <h2>Cuando las métricas mejoran y el sistema está roto</h2>
        <p><b>Qué es:</b> el caso en que latencia, errores y saturación <b>bajan todos juntos</b> y eso, lejos de ser
        una buena noticia, es la señal de que <b>dejaron de llegar pedidos</b>.</p>
        <p><b>Ejemplo:</b> un restaurante donde de golpe los platos salen en 3 minutos, no vuelve ninguno a la cocina
        y los mozos están descansados. Si solo mirás esos tres números, es el mejor día del año. Pero asomate al
        salón: <b>está vacío</b>. Se cortó la calle a dos cuadras y nadie puede llegar. La cocina funciona perfecto;
        el problema está <b>antes de la puerta</b>, y los que no pudieron entrar <b>no figuran en ninguna
        estadística</b> de la cocina.</p>
        <p><b>Cómo se razona:</b></p>
        <ol>
          <li>Ves que las métricas "mejoran". Antes de festejar, mirá <b>el tráfico</b>.</li>
          <li>Si el tráfico <b>cayó</b>, la mejora es aritmética: estás midiendo sobre poquísimas operaciones. El p95 baja porque no hay cola, y los errores bajan porque casi no hay pedidos que puedan fallar.</li>
          <li>Que las cuatro señales se muevan <b>en el mismo sentido y al mismo tiempo</b> es la pista: un sistema que mejora de verdad no deja de recibir trabajo.</li>
          <li>Si no llegan los pedidos, la falla está <b>aguas arriba</b> del servicio: DNS, balanceador, un certificado vencido, un cambio de red o de firewall, o la app del cliente.</li>
        </ol>
        <p><b>Por qué no suena ninguna alarma:</b> porque las alarmas clásicas usan un <b>umbral estático
        superior</b> ("latencia &gt; 2 s", "errores &gt; 1%", "CPU &gt; 80%") y acá <b>todo está bajando</b>. Para
        detectarlo hacen falta otras dos cosas:</p>
        <ul>
          <li>Una alarma de <b>umbral inferior</b> o, mejor, de <b>desvío respecto de la línea base</b>: comparar con el mismo día y hora de la semana anterior. Es detección de <b>anomalía</b>, no de umbral.</li>
          <li><b>Pruebas sintéticas</b>: un robot que cada minuto hace la operación completa desde afuera y alerta si falla. Es lo único que ve lo que el usuario ve, porque el servidor <b>no puede registrar</b> un pedido que nunca le llegó.</li>
        </ul>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando te den una <b>tabla de métricas</b> y los usuarios se
        quejen igual. Mirá siempre la columna de <b>tráfico</b> antes que ninguna otra, y fijate si el reclamo
        empieza a una <b>hora redonda</b> — eso sugiere un cambio programado, no una degradación.</p>
        <p><b>Ojo, conecta con:</b> es el punto 2.1 del parcial 2026, 8 puntos: el tráfico cae de 380 a 8
        solicitudes por minuto (98%) mientras la latencia baja de 0,6 s a 0,2 s y los errores llegan a cero.</p>

        <h2>Cuando el tráfico no se mueve y todo lo demás empeora</h2>
        <p><b>Qué es:</b> el caso contrario al anterior. Llega <b>la misma cantidad de pedidos de siempre</b> pero la
        latencia, los errores y la saturación suben. Eso descarta la demanda: <b>el problema es interno</b>.</p>
        <p><b>Ejemplo:</b> el mismo restaurante, con la misma cantidad de mesas de todos los sábados, y de golpe los
        platos tardan el triple y vuelven de la mesa. No es que vino más gente: vino <b>la misma</b>. Entonces pasó
        algo adentro — se rompió una hornalla, entró un cocinero nuevo, cambiaron la receta. Y si preguntás qué
        cambió y te dicen "a las seis y media estrenamos el menú nuevo", ya sabés por dónde empezar.</p>
        <p><b>Cómo se razona, señal por señal:</b></p>
        <ol>
          <li><b>Tráfico plano</b> (415 → 405 solicitudes por minuto, incluso baja un poco). <b>Esto responde la pregunta de si es un problema de demanda: no lo es.</b> El sistema recibe la misma carga que cuando andaba bien y responde peor, así que la causa está adentro.</li>
          <li><b>Saturación en ascenso</b>: es la que <b>anticipa</b>. Pasa de 54-55% a 61% cuando latencia y errores todavía se ven normales, y después se dispara a 88% y 97%. Cuando el recurso saturado es el <b>pool de conexiones a la base</b>, al 97% casi no quedan conexiones libres: los pedidos hacen cola <b>esperando una conexión</b>, no esperando a la base.</li>
          <li><b>Latencia en ascenso</b>: es <b>consecuencia</b> de la saturación, no causa. Aparece después.</li>
          <li><b>Errores en ascenso</b>: son la última etapa. Cuando la espera supera el timeout, el pedido se cae: por eso los 5xx suben <b>al final</b>, no al principio.</li>
        </ol>
        <p class="mini"><b>El orden importa y es lo que se corrige:</b> primero satura el recurso, después sube la
        latencia, al final aparecen los errores. Por eso la <b>saturación es la señal predictiva</b> — es la única que
        avisa cuando todavía se puede hacer algo — y por eso la alarma conviene ponerla ahí, no en los errores.</p>
        <p><b>Lo que hay que mirar apenas descartás la demanda:</b></p>
        <ul>
          <li><b>¿Qué cambió?</b> Un <b>despliegue</b> poco antes es la causa número uno. Si a las 18:45 salió una versión nueva y a las 19:00 empezó todo, la correlación es tan fuerte que la primera acción es <b>volver a la versión anterior</b> (<i>rollback</i>) y recién después investigar con calma.</li>
          <li><b>Qué suele traer una versión que satura el pool:</b> una consulta <b>sin índice</b> que ahora tarda y retiene la conexión · el <b>problema N+1</b> del ORM, que dispara cientos de consultas donde antes había una · conexiones que <b>no se devuelven</b> al pool (una fuga) · transacciones abiertas más tiempo del necesario.</li>
          <li><b>Cómo se confirma:</b> con <b>trazas distribuidas</b>, para ver qué tramo se comió el tiempo, y con las consultas lentas de la base.</li>
        </ul>
        <div class="callout key">
          <div class="callout-title">Los dos casos, uno al lado del otro</div>
          <div class="table-wrap"><table class="data">
            <thead><tr><th></th><th>Tráfico <b>cae</b></th><th>Tráfico <b>plano</b></th></tr></thead>
            <tbody>
              <tr><td>Latencia y errores</td><td><b>Mejoran</b> (y es mentira)</td><td><b>Empeoran</b></td></tr>
              <tr><td>¿Es problema de demanda?</td><td>No: <b>no llega demanda</b></td><td>No: <b>la demanda es la misma</b></td></tr>
              <tr><td>Dónde está la falla</td><td><b>Aguas arriba</b>: red, DNS, balanceador, certificado, el cliente</td><td><b>Adentro</b>: el servicio o la base</td></tr>
              <tr><td>Qué señal lo delata</td><td><b>Tráfico</b></td><td><b>Saturación</b> (anticipa)</td></tr>
              <tr><td>Por qué no sonó la alarma</td><td>El umbral es <b>estático superior</b> y todo baja</td><td>Sí debería sonar, si hay alarma de saturación; si no la hay, solo se entera el usuario</td></tr>
              <tr><td>Primera acción</td><td>Prueba sintética desde afuera, revisar el borde</td><td><b>Rollback</b> del despliegue, después trazas</td></tr>
            </tbody>
          </table></div>
          <p class="mini">Es el <b>mismo punto</b> en los dos parciales de 2026, con la tabla invertida. Lo que
          evalúan es si leés <b>el tráfico primero</b> para decidir si la causa es externa o interna.</p>
        </div>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>interprete la evolución de cada señal</b>", "<b>¿se trata de un
        problema de demanda?</b>", "<b>¿cuál de las señales anticipó el problema?</b>".</p>
        <p><b>Ojo, conecta con:</b> es el punto 2.1 del parcial de <b>martes 2026</b> (VoltaRed), 8 puntos, con el
        despliegue de las 18:45 puesto en el enunciado como pista.</p>

        <h2>Alertas</h2>
        <p><b>Qué es:</b> que el sistema <b>te avise</b> cuando algo se va de rango, sin que nadie esté mirando el
        tablero.</p>
        <p><b>Ejemplo:</b> la alarma de humo. No te sirve que alguien esté mirando el techo todo el día: la alarma
        suena sola. Pero si suena cada vez que tostás pan, <b>a la semana la desconectás</b> — y el día del incendio
        está desconectada. Una alerta que no se atiende es peor que no tenerla.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Elegís una métrica y un <b>umbral con duración</b>: "errores por encima del 5% <b>durante 5 minutos</b>". La duración evita que un pico de un segundo despierte a alguien.</li>
          <li>Cuando se cumple, se avisa por el canal que corresponda: mail, chat, teléfono.</li>
          <li>La alerta dice <b>qué está mal para el usuario</b>, no qué número se movió: "el 5% de los pagos está fallando" es útil; "el procesador está al 80%" no.</li>
          <li>Cada alerta tiene algo <b>para hacer</b>. Si no hay nada que hacer, no es una alerta: es un gráfico.</li>
        </ol>
        <div class="callout key">
          <div class="callout-title">Los tres tipos de umbral, que es donde más confunden</div>
          <p>No todas las alarmas vigilan lo mismo. Hay tres variantes, y el parcial las nombra con estos términos
          exactos:</p>
          <div class="table-wrap"><table class="data">
            <thead><tr><th>Tipo</th><th>Qué vigila</th><th>Sirve para</th><th>No sirve para</th></tr></thead>
            <tbody>
              <tr><td><b>Umbral estático superior</b><br/>(el más común — el "umbral general")</td><td>Que la métrica <b>no supere</b> un número fijo: "errores &gt; 5%", "latencia &gt; 2 s", "CPU &gt; 80%"</td><td>Errores, latencia, saturación: todo lo que es malo cuando <b>sube</b></td><td>Detectar que <b>algo dejó de llegar</b>: si el tráfico cae, nada sube, así que nunca se dispara</td></tr>
              <tr><td><b>Umbral estático inferior</b><br/>(el "umbral mínimo")</td><td>Que la métrica <b>no caiga por debajo</b> de un número fijo: "tráfico &lt; 100 sol/min en horario operativo"</td><td>Tráfico, pedidos por minuto: todo lo que es malo cuando <b>baja</b></td><td>Negocios con tráfico naturalmente variable (de madrugada un umbral fijo dispara falsas alarmas)</td></tr>
              <tr><td><b>Detección de anomalía / tendencia</b><br/>(no es un número fijo)</td><td>Que la métrica <b>se desvíe de su propio comportamiento histórico</b>: "tráfico 50% por debajo del mismo horario la semana pasada"</td><td>Cualquier métrica con un patrón que varía por hora/día (tráfico de un e-commerce, por ejemplo)</td><td>Nada en particular; es más cara de implementar, por eso no es la default</td></tr>
            </tbody>
          </table></div>
          <p class="mini"><b>Por qué importa la distinción:</b> casi todas las alarmas que armás por default son
          <b>umbral estático superior</b>, y es la única que <b>no</b> detecta una caída de tráfico — porque una caída
          nunca "supera" nada. Para el caso de "cayó el tráfico y nadie se entera" hacen falta las otras dos: un
          <b>umbral mínimo</b> (rápido de poner, pero rígido) o, mejor, <b>detección de anomalía</b> contra la línea
          base histórica (más robusto, porque un sábado y un lunes no tienen el mismo tráfico "normal").</p>
        </div>

        <p><b>Pros:</b> te enterás antes que el usuario <i>(disponibilidad)</i> · baja el tiempo de reparación
        <i>(confiabilidad)</i>.</p>
        <p><b>Contras:</b> <b>la fatiga de alertas</b>: demasiadas y se ignoran todas → se mitiga con pocas alertas,
        bien elegidas, basadas en el SLO · las falsas alarmas destruyen la confianza → se mitiga con umbrales medidos y
        duración mínima.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> junto con las métricas. Y el nombre de la alerta que casi nadie
        pone: <b>la DLQ con mensajes</b>.</p>

        <h2>SLI, SLO y SLA · RPO y RTO</h2>
        <p><b>Qué es:</b> las cinco siglas de "cuánto tenés que andar bien" y "cuánto podés perder si te caés".</p>
        <p><b>Ejemplo:</b> una empresa de mudanzas. El <b>SLI</b> es lo que <b>medís</b>: qué porcentaje de mudanzas
        llegó en el día prometido. El <b>SLO</b> es tu <b>meta interna</b>: "el 99% tiene que llegar a tiempo". El
        <b>SLA</b> es lo que <b>firmás con el cliente</b>, con multa si no cumplís — por eso se promete <b>menos</b>
        que la meta interna: SLA del 95%, SLO del 99%, así tenés margen.</p>
        <p>Y para cuando se incendia el depósito: el <b>RPO</b> es <b>cuánta información</b> estás dispuesto a perder
        (si hacés copia de respaldo cada 6 horas, podés perder hasta 6 horas de datos) y el <b>RTO</b> es <b>cuánto
        tiempo</b> podés estar sin operar (4 horas hasta volver a andar).</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Sigla</th><th>Qué es</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><b>SLI</b></td><td>El <b>indicador</b>: el número que medís</td><td>99,2% de pedidos sin error este mes</td></tr>
            <tr><td><b>SLO</b></td><td>El <b>objetivo</b> interno sobre ese número</td><td>≥ 99,5% mensual, p95 &lt; 300 ms</td></tr>
            <tr><td><b>SLA</b></td><td>El <b>contrato</b> con el cliente, con penalidad</td><td>99% mensual o se descuenta la factura</td></tr>
            <tr><td><b>RPO</b></td><td>Cuántos <b>datos</b> podés perder</td><td>15 minutos → respaldo cada 15 minutos</td></tr>
            <tr><td><b>RTO</b></td><td>Cuánto <b>tiempo caído</b> podés tolerar</td><td>2 horas → hace falta un plan de recuperación probado</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>El número que conviene saber:</b> "tres nueves" (99,9% al año) son <b>unas 9 horas</b> de
        caída permitidas; "cuatro nueves" (99,99%) son <b>52 minutos</b>. Cada nueve extra <b>multiplica el costo</b>,
        porque obliga a duplicar todo y automatizar la recuperación. Ése es el argumento cuando el enunciado pide
        disponibilidad altísima con poco presupuesto.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>disponibilidad del 99,9%</b>", "<b>acuerdo de nivel de
        servicio</b>", "<b>plan de recuperación ante desastres</b>", "<b>copias de respaldo</b>".</p>

        <h1 class="sec">Sección 13 · Nube, contenedores y despliegue</h1>

        <h2>Contenedor y orquestador</h2>
        <p><b>Qué es:</b> un <b>contenedor</b> es tu programa empaquetado con todo lo que necesita para correr. Un
        <b>orquestador</b> es el que decide cuántas copias levantar y dónde.</p>
        <p><b>Ejemplo:</b> la vianda y el que arma el catering. La <b>vianda</b> trae la comida, los cubiertos y la
        servilleta: la abrís en cualquier lado y funciona igual, sin depender de que la oficina tenga microondas. Eso
        es el contenedor: termina con el "en mi máquina andaba". El <b>orquestador</b> es el encargado del catering:
        cuenta cuánta gente hay, pide más viandas si falta, reemplaza la que se cayó al piso y reparte.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Escribís una receta (un <code>Dockerfile</code>) que dice qué lleva adentro: el sistema base, las bibliotecas, tu código.</li>
          <li>Se construye una <b>imagen</b>, que es el paquete inmutable y versionado. La misma imagen corre en tu máquina, en pruebas y en producción.</li>
          <li>El orquestador (Kubernetes es el más común) levanta <b>N copias</b> de esa imagen, las reparte entre máquinas y les pone un balanceador adelante.</li>
          <li>Si una se muere, <b>la reemplaza sola</b>; si sube la carga, levanta más. Eso es el autoescalado.</li>
        </ol>
        <p><b>Pros:</b> lo mismo corre igual en todos lados <i>(portabilidad)</i> · levantar una instancia tarda
        segundos, no minutos <i>(escalabilidad)</i> · se reemplaza lo caído sin intervención <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> Kubernetes es <b>complejo de operar</b> y necesita gente que lo sepa → se mitiga usando un
        servicio administrado de la nube · hay que pensar dónde viven los datos, porque <b>el contenedor es
        descartable</b> y lo que escriba adentro se pierde → se mitiga con bases y almacenamiento externos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en el diagrama de despliegue, como el <b>nodo</b> donde corre cada
        instancia. Y siempre que digas "autoescalado".</p>

        <h2>IaaS, PaaS y SaaS</h2>
        <p><b>Qué es:</b> tres niveles de cuánto te resuelve el proveedor de nube y cuánto manejás vos.</p>
        <p><b>Ejemplo:</b> tres formas de comer una pizza. <b>IaaS</b>: te venden harina, queso y el horno — hacés
        todo, controlás todo, y si sale mal es tuyo. <b>PaaS</b>: te venden la masa pre-amasada y la ponés al horno
        con lo que quieras — te ahorrás la parte aburrida y elegís el relleno. <b>SaaS</b>: pedís la pizza hecha —
        no cocinás nada, pero comés lo que hay en la carta.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>Qué te dan</th><th>Qué manejás vos</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><b>IaaS</b><br/>infraestructura</td><td>Máquinas virtuales, red, disco</td><td><b>Todo</b>: sistema operativo, parches, servidor de aplicación, tu código</td><td>Una máquina virtual en la nube</td></tr>
            <tr><td><b>PaaS</b><br/>plataforma</td><td>Un lugar donde subir tu código y listo</td><td><b>Solo tu código</b> y la configuración</td><td>Base de datos administrada, servicio de contenedores administrado</td></tr>
            <tr><td><b>SaaS</b><br/>software</td><td>La aplicación terminada</td><td><b>Nada técnico</b>: solo la usás y la configurás</td><td>El correo corporativo, la pasarela de pagos</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Los dos términos que acompañan:</b> <b>elasticidad</b> es que los recursos crecen y
        decrecen solos con la demanda; <b>pago por uso</b> es que pagás lo que consumiste y no una capacidad fija. Son
        los dos argumentos de costo cuando el enunciado dice "picos pocas veces al año": en un centro de datos propio
        pagás todo el año la capacidad del pico.</p>
        <p><b>Pros de la nube:</b> no se compra hardware por adelantado <i>(costo)</i> · elasticidad para los picos
        <i>(escalabilidad)</i> · servicios administrados que el equipo chico no tendría que operar <i>(mantenibilidad)</i>
        · respaldos y varias zonas geográficas <i>(disponibilidad)</i>.</p>
        <p><b>Contras:</b> <b>dependencia del proveedor</b>, difícil de revertir → se mitiga con contenedores y
        tecnologías estándar · el costo se dispara si nadie lo mira → se mitiga con alertas de gasto · datos
        sensibles fuera de la organización → se mitiga con cifrado y eligiendo la región.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>picos pocas veces al año</b>", "<b>no queremos comprar
        servidores</b>", "<b>equipo chico sin personal de infraestructura</b>", "<b>Hot Sale</b>".</p>

        <h2>Cómo se despliega sin cortar el servicio</h2>
        <p><b>Qué es:</b> las formas de poner una versión nueva en producción sin apagar nada y pudiendo volver
        atrás.</p>
        <p><b>Ejemplo:</b> cambiar el menú de un restaurante. Lo prudente no es cambiar las 40 mesas de golpe: le
        ofrecés el menú nuevo a <b>dos mesas</b>, mirás si vuelven los platos, y si todo bien lo extendés. Si la gente
        lo devuelve, volvés al menú de siempre y perdiste dos mesas, no la noche.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Estrategia</th><th>Cómo es</th><th>Ventaja</th></tr></thead>
          <tbody>
            <tr><td><b>Progresivo</b> (<i>rolling</i>)</td><td>Se van reemplazando las instancias de a una</td><td>Sin corte, es lo que hace el orquestador por defecto</td></tr>
            <tr><td><b>Azul-verde</b></td><td>Dos entornos completos; se cambia el tráfico de golpe de uno al otro</td><td>La vuelta atrás es <b>instantánea</b>: se apunta al entorno viejo</td></tr>
            <tr><td><b>Canario</b></td><td>La versión nueva recibe primero el 5% del tráfico, después 25%, después todo</td><td>Si rompe, <b>afecta a poca gente</b> y se detecta con las métricas</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Lo que hay que saber decir:</b> toda estrategia de despliegue sirve si podés <b>volver
        atrás</b> (<i>rollback</i>) rápido y si estás <b>mirando las métricas</b> durante y después. Por eso, cuando
        en un parcial las métricas se degradan justo después de un despliegue, la primera acción es <b>rollback</b> y
        no investigar: investigás después, con el servicio sano. Y si el cambio toca la base de datos, se aplica
        <b>Expand &amp; Contract</b>, porque los datos no vuelven atrás solos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>sin interrumpir el servicio</b>", "<b>se desplegó una versión
        nueva</b>", "<b>cómo liberaría los cambios</b>".</p>

        <h1 class="sec">Sección 14 · Cómo se dibuja el diagrama</h1>
        <p class="mini"><b>Por qué una sección entera:</b> en los dos parciales de 2026 el diagrama de componentes y
        despliegue vale <b>6 puntos</b>, y es lo que más se entrega incompleto. No se corrige el dibujo lindo: se
        corrige que estén <b>los elementos</b> y que los conectores estén <b>rotulados</b>.</p>

        <h2>Componente, interfaz y conector</h2>
        <p><b>Qué es:</b> un <b>componente</b> es una pieza de software que se despliega y se reemplaza como unidad;
        la <b>interfaz</b> es por dónde se lo usa; el <b>conector</b> es la línea que los une, con el protocolo
        escrito encima.</p>
        <p><b>Ejemplo:</b> los electrodomésticos de una casa. Cada aparato es un <b>componente</b>: podés cambiar la
        heladera sin tocar el lavarropas. El <b>enchufe</b> es la interfaz: lo que el aparato <b>ofrece</b> o
        <b>necesita</b>. Y el cable con su voltaje es el <b>conector con su protocolo</b>: si no coinciden, no
        enchufa.</p>
        <div class="grid-2">
          <div>${APP.svgComponente("Servicio de Sesiones")}</div>
          <div>${APP.svgBallSocket("API Gateway", "Servicio I", "IFichaEstacion")}</div>
        </div>
        <p><b>Cómo se dibuja:</b></p>
        <ol>
          <li>Cada componente es un <b>rectángulo</b> con su nombre y, arriba, el <b>estereotipo</b> entre comillas
          francesas: <code>«servicio»</code>, <code>«broker»</code>, <code>«cache»</code>, <code>«externo»</code>,
          <code>«base de datos»</code>. El estereotipo dice <b>qué clase de cosa</b> es.</li>
          <li>La interfaz que un componente <b>ofrece</b> se dibuja como una <b>bolita</b> con su nombre
          (<code>IFichaEstacion</code>); la que otro <b>necesita</b>, como un <b>semicírculo</b> que la abraza. Eso es
          la notación <b>bola y zócalo</b> (<i>ball and socket</i>).</li>
          <li>Si no te da el tiempo, una <b>flecha</b> del que usa al que es usado alcanza — pero <b>con el protocolo
          escrito</b>.</li>
          <li><b>Rotulá todos los conectores</b>: <code>HTTPS 443</code>, <code>AMQP 5672</code>, <code>JDBC</code>,
          <code>REST/JSON</code>. Es lo que más se descuenta y lo más rápido de poner.</li>
        </ol>

        <h2>Nodo y artefacto (el diagrama de despliegue)</h2>
        <p><b>Qué es:</b> un <b>nodo</b> es dónde corre algo — una máquina, un contenedor, un dispositivo. Un
        <b>artefacto</b> es la cosa concreta que se despliega adentro.</p>
        <p><b>Ejemplo:</b> el edificio y las oficinas. El <b>nodo</b> es el edificio con su dirección; el
        <b>artefacto</b> es la empresa que alquila el piso 3. La misma empresa puede mudarse a otro edificio, y el
        mismo edificio puede alojar otra empresa.</p>
        <div class="grid-2">
          <div>${APP.svgNodo("servidor", "Nodo de aplicación", "sesiones.jar")}</div>
          <div>${APP.svgNodo("dispositivo", "Celular del conductor", "app.apk")}</div>
        </div>
        <p class="mini"><b>La diferencia entre los dos diagramas, que a veces preguntan:</b> el de <b>componentes</b>
        responde "<b>de qué partes está hecho</b> y cómo se hablan"; el de <b>despliegue</b> responde "<b>en qué
        máquinas corre</b> cada parte". Cuando el parcial pide "componentes y despliegue" en un solo dibujo —que es
        lo que pidió en 2026— se dibujan los nodos como cajas grandes y los componentes adentro.</p>

        <h2>Cola y broker</h2>
        <p><b>Qué es:</b> cómo se dibuja la comunicación asincrónica, que es la que más se dibuja mal.</p>
        <div>${APP.svgCola("cola.cobros", "Servicio de Sesiones", "Worker de cobros")}</div>
        <p><b>Las tres reglas:</b></p>
        <ol>
          <li>El broker es un <b>componente propio</b>, con estereotipo <code>«broker» RabbitMQ</code>. No es una
          flecha ni una nube: es una caja.</li>
          <li><b>Las flechas NO van del productor al consumidor.</b> Van del productor <b>al broker</b> y del broker
          <b>al consumidor</b>. Ese es justamente el punto: <b>no se conocen entre sí</b>, los dos conocen al broker.
          Dibujar la flecha directa es decir que están acoplados, que es lo contrario de lo que querés mostrar.</li>
          <li>El protocolo del conector es <b>AMQP (5672)</b>. Y si ponés la <b>DLQ</b> colgando del broker con línea
          punteada, mostrás que pensaste el caso de error.</li>
        </ol>

        <h2>La lista de control del diagrama</h2>
        <p><b>Qué es:</b> lo que tiene que estar sí o sí. Dibujalo siempre en este orden y no te vas a olvidar
        nada.</p>
        <ol>
          <li><b>Clientes</b>, arriba: web, app móvil, panel. Con su tipo entre comillas (<code>«SPA»</code>, <code>«híbrida»</code>).</li>
          <li><b>CDN</b>, si hay estáticos, imágenes o mapas.</li>
          <li><b>Balanceador</b>, con <code>HTTPS 443</code> y la mención de los <b>health checks</b>.</li>
          <li><b>API Gateway</b>, si hay más de un servicio: es donde se <b>valida el JWT</b>.</li>
          <li><b>Service Registry</b> (Eureka, Consul) <b>si proponés microservicios</b>. Con monolito modular no va: ahí va el <b>balanceador delante de las N instancias</b>.</li>
          <li><b>BFF</b> (un backend por tipo de cliente), opcional, si los clientes necesitan datos muy distintos.</li>
          <li><b>Instancias de aplicación</b>, con el <b>xN</b> escrito y la palabra <b>autoescalado</b> si hay picos.</li>
          <li><b>Caché</b> (Redis) como componente aparte, no como una nube al costado.</li>
          <li><b>Broker</b> y <b>worker</b>, si hay algo asincrónico. Más la <b>DLQ</b>.</li>
          <li><b>Bases de datos</b>, <b>una por servicio</b>, con la <b>réplica de lectura</b> donde haya reportes.</li>
          <li><b>Object storage</b>, si hay archivos, fotos o adjuntos.</li>
          <li><b>Sistemas externos</b> con estereotipo <code>«externo»</code>: pasarela de pagos, proveedor de avisos.</li>
          <li><b>Todos los conectores rotulados</b> con protocolo y puerto.</li>
        </ol>
        <p class="mini"><b>Si te queda un minuto:</b> poné una leyenda chiquita al costado explicando los
        estereotipos. Y revisá que <b>no haya ninguna flecha sin rótulo</b>, porque cada una sin rotular es medio
        punto que regalás.</p>

        <h2>Ejemplo completo: todos los componentes juntos</h2>
        <p><b>Qué es:</b> un único diagrama de referencia con <b>todo</b> lo que suele aparecer en un parcial, para
        que tengas un molde armado la primera vez que te sientas a dibujar algo así: navegador, CDN, balanceador, API
        Gateway, un proveedor de identidad externo, varias instancias de servicio, una base <b>relacional</b>, una
        <b>NoSQL</b>, un <b>broker</b> y un worker — con <b>cada conector rotulado</b> por el protocolo que usa.</p>
        ${APP.uml(`flowchart TB
    NAV["🖥️ Navegador<br/>(cliente)"]
    CDN["«CDN»<br/>estáticos, imágenes, JS/CSS"]
    LB["«balanceador»<br/>Load Balancer<br/>health checks"]
    GW["«API Gateway»<br/>valida token, rate limit"]
    AUTH["«externo»<br/>Auth0<br/>Identity Provider"]
    subgraph APPS["Instancias de la aplicación — xN, autoescalado"]
      S1["Servicio de Pedidos"]
      S2["Servicio de Catálogo"]
    end
    MYSQL[("MySQL<br/>«relacional»<br/>pedidos, stock")]
    MONGO[("MongoDB<br/>«documentos»<br/>catálogo de productos")]
    RMQ{{"«broker» RabbitMQ<br/>cola de notificaciones"}}
    WK["Worker de notificaciones<br/>xN"]
    NAV -->|"HTTP/HTTPS<br/>(TCP 443)"| CDN
    NAV -->|"HTTP/HTTPS<br/>(TCP 443)"| LB
    LB -->|"HTTP<br/>(TCP)"| GW
    GW -->|"HTTPS<br/>(TCP 443) · OAuth2/OIDC"| AUTH
    GW -->|"HTTP<br/>(TCP)"| S1
    GW -->|"HTTP<br/>(TCP)"| S2
    S1 -->|"TCP 3306<br/>protocolo MySQL"| MYSQL
    S2 -->|"TCP 27017<br/>protocolo MongoDB"| MONGO
    S1 -->|"AMQP<br/>(TCP 5672)"| RMQ
    RMQ -->|"AMQP<br/>(TCP 5672)"| WK
    style AUTH fill:#fef3c7,stroke:#b45309,color:#0f172a
    style CDN fill:#e0f2fe,stroke:#0284c7,color:#0f172a`, "Arquitectura de referencia, con todos los protocolos rotulados")}
        <p><b>Cómo se lee, componente por componente:</b></p>
        <ul>
          <li><b>Navegador:</b> es el cliente. Le habla <b>directo a la CDN</b> para lo estático (imágenes, JS, CSS) y
          <b>al balanceador</b> para todo lo dinámico. Dos caminos separados a propósito: lo estático no debería
          pasar por tu backend.</li>
          <li><b>CDN:</b> sirve contenido cacheado desde el nodo más cercano, sin tocar tu infraestructura.</li>
          <li><b>Load Balancer:</b> primer punto de tu infraestructura propia. Reparte entre réplicas del gateway (o
          directo a las instancias, si no hay gateway) y saca de rotación lo que no responde al health check.</li>
          <li><b>API Gateway:</b> única puerta de entrada a los servicios. Acá se <b>valida el token</b> antes de
          reenviar, y por eso habla con Auth0.</li>
          <li><b>Auth0:</b> un <b>proveedor de identidad externo</b> (estereotipo <code>«externo»</code>, porque no es
          tuyo). El gateway le pregunta si un token es válido, o redirige ahí el login. Es exactamente lo mismo que
          harías con un <b>IAM/SSO propio</b>, pero tercerizado.</li>
          <li><b>Instancias de la aplicación:</b> <b>stateless</b>, en N copias, escalando horizontal. Cada servicio es
          dueño de su propia base — acá hay dos, y <b>son de dos motores distintos</b> a propósito.</li>
          <li><b>MySQL:</b> para lo que necesita <b>transacciones y consistencia fuerte</b> — pedidos, stock, dinero.
          Es <b>relacional</b>.</li>
          <li><b>MongoDB:</b> para lo que tiene <b>forma variable</b> y se lee mucho más de lo que se escribe — un
          catálogo de productos con atributos distintos según la categoría. Es <b>de documentos</b> (NoSQL).</li>
          <li><b>RabbitMQ:</b> para lo que <b>no necesita respuesta inmediata</b> — mandar una notificación. El
          servicio publica y se olvida; el worker la consume cuando puede.</li>
        </ul>
        <div class="callout key">
          <div class="callout-title">Las tres familias de protocolo, que es lo que hay que distinguir</div>
          <p>Todo en este diagrama viaja sobre <b>TCP</b> — es el transporte de abajo de todo — pero <b>encima de
          TCP</b> se habla uno de tres lenguajes distintos, y eso es lo que hay que rotular en el conector:</p>
          <ul>
            <li><b>HTTP/HTTPS</b> (típicamente puerto 80/443): el lenguaje de la <b>web y las API REST</b>. Navegador
            ↔ CDN/balanceador, balanceador ↔ gateway, gateway ↔ servicios, gateway ↔ Auth0.</li>
            <li><b>El protocolo propio de cada base de datos</b>, cada uno con su puerto estándar: <b>MySQL usa el
            3306</b>, <b>MongoDB usa el 27017</b> (Postgres usaría 5432). No son HTTP: son protocolos binarios
            propios, hablados por un <b>driver</b> (JDBC para MySQL, el driver nativo de Mongo).</li>
            <li><b>AMQP</b> (puerto 5672): el lenguaje de <b>RabbitMQ</b>. Lo hablan el que publica y el que consume,
            cada uno con el broker — nunca entre ellos directamente.</li>
          </ul>
          <p class="mini">En el parcial, escribir <b>"TCP 3306"</b> en el conector a MySQL suma más que escribir
          solo "conexión a la base": muestra que sabés que no es HTTP. Es un detalle chico que se nota.</p>
        </div>

        <h1 class="sec">Sección 15 · Atributos de calidad: el idioma del parcial</h1>

        <div class="callout warn">
          <div class="callout-title">Leé esto antes que nada: qué NO es un atributo de calidad</div>
          <p>La cátedra lo dejó por escrito al corregir el parcial 2026: <b>"NO se tomó como válido nada que no sea un
          atributo de calidad de la ISO"</b>. Y nombró tres que <b>no</b> lo son y que todo el mundo usa:</p>
          <ul>
            <li><b>"Time to market"</b> o "tiempo de salida" → <b>NO es atributo de calidad.</b></li>
            <li><b>El costo</b> → <b>NO es atributo de calidad.</b></li>
            <li><b>"Es lo más moderno"</b> → obviamente no.</li>
          </ul>
          <p>El <b>tamaño del equipo</b> y el <b>plazo</b> tampoco lo son: son <b>datos del contexto</b>. Se
          consideran y se mencionan, pero <b>no reemplazan</b> a los atributos. Si tu justificación de arquitectura
          dice "elijo monolito porque somos 6 y tenemos 4 meses", <b>no justificaste con atributos de calidad</b> y
          ese punto se va.</p>
          <p><b>Cómo se dice bien:</b> "priorizo la <b>mantenibilidad</b> <i>(facilidad para modificar el sistema)</i>,
          que con un equipo chico y un plazo corto es el atributo determinante, y la <b>eficiencia de desempeño</b>
          <i>(sin latencia de red entre módulos)</i>, resignando <b>escalabilidad</b> y <b>disponibilidad</b>". El
          equipo y el plazo aparecen como <b>evidencia</b>, no como el atributo.</p>
          <p class="mini"><b>Y siempre definí el atributo entre paréntesis</b>, aunque te parezca obvio. El enunciado
          dice "justifique con al menos tres atributos de calidad <b>(defínalos)</b>": la definición vale puntos
          propios.</p>
        </div>

        <h2>Qué es un atributo de calidad</h2>
        <p><b>Qué es:</b> una característica de <b>cómo</b> funciona el sistema, no de <b>qué</b> hace. "Registrar un
        envío" es una función; "que lo registre en menos de 2 segundos con 500 personas a la vez" es un atributo de
        calidad.</p>
        <p><b>Ejemplo:</b> comprar un auto. "Que tenga cuatro ruedas y ande" es la función: lo cumplen todos. Lo que
        decide la compra es lo otro: <b>cuánto consume</b>, <b>qué tan seguro es</b>, <b>cuánto cuesta el service</b>,
        <b>si entra toda la familia</b>. Nadie elige el auto por la función; todos lo eligen por los atributos. Con la
        arquitectura es igual: <b>cualquier</b> arquitectura cumple los requisitos funcionales, y por eso se evalúa
        según los atributos.</p>
        <p><b>Cómo funciona (y es exactamente lo que se corrige):</b></p>
        <ol>
          <li>Leés el enunciado y <b>subrayás</b> las frases que no hablan de funciones: "miles de usuarios simultáneos", "datos sensibles", "4 meses de plazo".</li>
          <li>Traducís cada frase a <b>un atributo</b>: escalabilidad, seguridad, time-to-market.</li>
          <li>Elegís una táctica concreta <b>para cada</b> atributo: balanceador + stateless, HTTPS + roles + auditoría, monolito modular.</li>
          <li><b>Nombrás el precio</b>: toda táctica mejora un atributo y empeora otro. Eso es lo que separa un 6 de un 10.</li>
        </ol>
        <p class="mini"><b>La estructura de la respuesta que esperan, en una línea:</b> <b>"Porque el enunciado dice
        X (evidencia), el atributo crítico es Y, por eso aplico Z (táctica), aceptando el costo W (trade-off)."</b> Si
        tu respuesta no tiene esas cuatro partes, le falta algo.</p>

        <h2>Los atributos que aparecen, con su táctica</h2>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Atributo</th><th>Qué significa</th><th>Frase del enunciado que lo dispara</th><th>Qué respondés</th></tr></thead>
          <tbody>
            <tr><td><b>Performance</b></td><td>Qué tan rápido responde</td><td>"demora en cargar", "consultas lentas"</td><td>Caché, CDN, índices, réplica de lectura, asincronía</td></tr>
            <tr><td><b>Escalabilidad</b></td><td>Si aguanta más carga sumando recursos</td><td>"miles de usuarios", "picos", "x8 el tráfico"</td><td>Horizontal + balanceador + stateless + autoescalado</td></tr>
            <tr><td><b>Disponibilidad</b></td><td>Qué proporción del tiempo está arriba</td><td>"99,9%", "no puede dejar de operar"</td><td>Redundancia, sin punto único de falla, health checks, circuit breaker</td></tr>
            <tr><td><b>Seguridad</b></td><td>Confidencialidad, integridad, autoría</td><td>"datos sensibles", "médicos", "pagos"</td><td>HTTPS, cifrado en reposo, roles, hash de contraseñas, auditoría</td></tr>
            <tr><td><b>Modificabilidad</b></td><td>Qué tan barato es cambiarlo</td><td>"se espera crecer", "cambios frecuentes"</td><td>Módulos por dominio, API versionada, Expand &amp; Contract</td></tr>
            <tr><td><b>Mantenibilidad</b></td><td>Qué tan fácil es entenderlo y arreglarlo</td><td>"equipo chico", "poca experiencia"</td><td>Monolito modular, convenciones, logs, documentación</td></tr>
            <tr><td><b>Interoperabilidad</b></td><td>Si se integra con otros sistemas</td><td>"integrar con el ERP", "actores externos"</td><td>REST con contrato claro, webhooks, formatos estándar</td></tr>
            <tr><td><b>Usabilidad</b></td><td>Qué tan cómodo es usarlo</td><td>"el operador trabaja 8 horas ahí"</td><td>SPA, respuesta inmediata, estados visibles</td></tr>
            <tr><td><b>Portabilidad</b></td><td>Si corre en distintos entornos</td><td>"equipos viejos", "Android y iPhone"</td><td>Cliente liviano, PWA, contenedores</td></tr>
            <tr><td><b>Consistencia</b></td><td>Si todos ven el mismo dato</td><td>"el stock no puede quedar mal"</td><td>Transacción en una sola base, normalizar; si cruza servicios, Saga</td></tr>
            <tr><td><b>Tolerancia a fallos</b></td><td>Si sigue andando cuando algo se rompe</td><td>"un servicio externo falla seguido"</td><td>Timeout, reintentos, circuit breaker, cola, DLQ</td></tr>
            <tr><td><b>Eficiencia de desempeño</b></td><td>Cuántos recursos consume para el trabajo que hace</td><td>"la base está al 80% de CPU", "sin latencia de red"</td><td>Caché, índices, monolito (llamadas en proceso), autoescalado</td></tr>
            <tr><td><b>Reusabilidad</b></td><td>Si un componente sirve en otros sistemas</td><td>"podría reutilizarse en otros productos"</td><td>Servicio aparte con API propia y contrato estable</td></tr>
            <tr><td><b>Fiabilidad</b></td><td>Que funcione correctamente durante el tiempo esperado</td><td>"no se puede perder ningún evento"</td><td>Cola durable, reintentos, idempotencia, DLQ</td></tr>
            <tr><td><b>Observabilidad</b></td><td>Si se puede saber qué pasa adentro</td><td>"detectar problemas", "diagnosticar"</td><td>Métricas (4 señales), logs centralizados, trazas, alertas</td></tr>
          </tbody>
        </table></div>

        <p class="mini"><b>Sobre el costo y el plazo:</b> son <b>restricciones del proyecto</b>, no atributos. Van en la frase como el <b>precio</b> que pagás ("acepto el costo de duplicar la infraestructura"), nunca como la <b>razón</b> de la decisión. La razón siempre es un atributo.</p>

        <h2>Cómo defender un atributo, pieza por pieza</h2>
        <p><b>Qué es:</b> la misma mareada que te pasa con las justificaciones del DER te pasa acá, y la solución es
        la misma: no es que te falte memoria, es que te falta <b>una estructura fija</b> para no improvisar bajo
        presión. Una frase de atributo que convence tiene <b>siempre</b> las mismas cuatro piezas.</p>
        <p><b>Ejemplo:</b> un abogado defendiendo un caso. No dice "mi cliente es inocente, créanme" — dice <b>de qué
        lo acusan</b> (el cargo, definido con precisión), <b>la prueba concreta</b> que tiene a favor, y <b>cómo esa
        prueba</b> responde exactamente al cargo. Si salta directo a la conclusión sin pasar por la prueba, pierde el
        caso aunque tenga razón. Con un atributo de calidad es igual: la conclusión ("es más escalable") sin la
        prueba no convence a nadie, aunque sea cierta.</p>
        <p><b>La fórmula de las cuatro piezas:</b></p>
        <div class="callout key">
          <p style="font-size:1.05em"><b>[Atributo] ([definición en una frase, la de la ISO]): [evidencia textual
          del enunciado] → [mecanismo concreto de tu arquitectura que lo logra].</b></p>
        </div>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Elegí sólo los atributos que de verdad cambian de opción a opción.</b> Si las dos alternativas son
          igual de seguras, nombrar "seguridad" no suma nada — tiene que ser un atributo donde <b>una gana y la otra
          pierde</b>.</li>
          <li><b>Definilo en una frase, siempre</b>, aunque te parezca obvio. Es gratis, lo piden textual ("defínalos")
          y sin la definición el corrector no sabe si entendiste el término o sólo lo memorizaste.</li>
          <li><b>Citá la frase exacta</b> del enunciado que te da la evidencia — un número, una restricción, una
          palabra clave. No inventes: si el enunciado no te dio nada, usá el dato de contexto (equipo, plazo) como
          evidencia, nunca como el atributo en sí.</li>
          <li><b>Decí el mecanismo</b>: qué hace <b>concretamente</b> tu arquitectura para lograrlo. Esta es la pieza
          que más se salta, y la que más puntos vale.</li>
        </ol>
        <p class="mini"><b>El error que más resta, y es el mismo en el 90% de las respuestas flojas:</b> nombrar el
        atributo sin el mecanismo. <b>"Es más escalable"</b> no dice nada — es la conclusión sin la prueba.
        <b>"El armado de la vista lo paga el navegador del usuario, no el servidor"</b> sí dice algo: ahí está el
        <i>cómo</i>. Si tu frase podría servir para justificar <b>cualquier</b> arquitectura sin cambiar una palabra,
        le falta el mecanismo.</p>

        <h2>Granularidad gruesa: la opción que no es ni monolito ni microfragmentado</h2>
        <p><b>Qué es:</b> cuando el enunciado ya te da servicios con nombre y límites claros (Servicio I, II, III),
        la opción de "servicios" no significa partir cada entidad en un microservicio: significa respetar <b>ese
        mismo corte</b>, sin ir más abajo.</p>
        <p><b>Ejemplo:</b> cortar una pizza. El enunciado ya te dio las porciones naturales — <b>tres</b> pedazos
        grandes. "Granularidad gruesa" es servir esas tres porciones tal cual. El error de sobre-fragmentar es cortar
        cada porción en diez pedacitos más: nadie come más rápido así, y ahora tenés treinta platitos para lavar en
        vez de tres.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Mirá los servicios que el <b>propio enunciado</b> ya nombra y separó con un título — ésa es tu
          granularidad de partida, no la inventes vos.</li>
          <li><b>No los partas más</b>: un servicio por entidad (uno para "Cliente", otro para "Dirección", otro para
          "Teléfono") es el antipatrón de <b>nanoservicios</b> — la red y el mantenimiento terminan costando más que
          lo que se gana.</li>
          <li>Cada uno de esos servicios <b>ya resuelve una operación de negocio completa</b> por sí solo, sin tener
          que llamar a diez más para hacer algo simple.</li>
          <li>Documentalo así: "arquitectura de servicios de granularidad gruesa — los <N> servicios del enunciado,
          sin llegar a nanoservicios".</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado describe varios servicios con nombre propio y
        preguntan monolito vs. servicios — es casi siempre la respuesta <b>intermedia</b> entre "todo junto" y "todo
        fragmentado", y suele ser la que espera la cátedra.</p>
        <p class="mini"><b>Ojo, conecta con:</b> en el parcial de miércoles 2026 (PaqueRed) la cátedra desarrolla
        exactamente esta opción como la "propuesta razonable": servicios de granularidad gruesa con los <b>tres
        servicios del enunciado</b>, sin llegar a nanoservicios, justificada con <b>escalabilidad, seguridad,
        reusabilidad/interoperabilidad y disponibilidad</b> — y presenta el monolito modular como la contrapartida,
        también válida, justificada con <b>mantenibilidad y eficiencia de desempeño</b>, reconociendo que se pierde
        escalabilidad y disponibilidad. Las dos están resueltas completas en el parcial resuelto.</p>

        <h2>Los seis compromisos que hay que saber de memoria</h2>
        <p><b>Qué es:</b> un <b>compromiso</b> (<i>trade-off</i>) es lo que resignás al mejorar otra cosa. No existe la
        decisión gratis, y el parcial se gana nombrando el precio.</p>
        <p><b>Ejemplo:</b> elegir casa. Más cerca del centro = más caro. Más grande = más lejos. Más barata = peor
        estado. No hay "cerca, grande y barata", y el que dice que encontró eso <b>no miró bien</b>.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Si querés…</th><th>Resignás…</th><th>Cómo se dice en el parcial</th></tr></thead>
          <tbody>
            <tr><td>Performance con <b>caché</b></td><td><b>Consistencia</b></td><td>"acepto consistencia eventual, con un TTL de 30 s, porque un listado desactualizado por medio minuto no rompe nada"</td></tr>
            <tr><td>Performance con <b>desnormalizar</b></td><td><b>Consistencia</b> e integridad</td><td>"duplico el dato y asumo el riesgo de que quede desfasado; lo mantengo con un disparador o recálculo"</td></tr>
            <tr><td><b>Escalabilidad</b> con microservicios</td><td><b>Simplicidad</b> y costo operativo</td><td>"gano despliegue independiente a cambio de red, trazas y consistencia eventual"</td></tr>
            <tr><td><b>Disponibilidad</b> con redundancia</td><td><b>Costo</b></td><td>"duplico la infraestructura; cada nueve de disponibilidad multiplica el gasto"</td></tr>
            <tr><td><b>Seguridad</b> con cifrado y validaciones</td><td><b>Performance</b> y comodidad</td><td>"acepto el costo del hash lento y del handshake TLS"</td></tr>
            <tr><td><b>Salir rápido</b> (monolito)</td><td><b>Escalabilidad</b> granular a futuro</td><td>"con 6 personas y 4 meses, monolito modular; dejo los límites marcados para extraer servicios después"</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Y el que resume todo, por si lo preguntan:</b> el <b>teorema CAP</b> dice que cuando la red
        entre dos partes se corta (<b>P</b>, partición), tenés que elegir entre <b>C</b> (consistencia: cortar el
        servicio para no dar datos mal) y <b>A</b> (disponibilidad: seguir atendiendo aunque el dato esté viejo). Una
        base relacional elige <b>C</b>; la mayoría de las NoSQL eligen <b>A</b>. Por eso el stock se guarda en la
        relacional y el catálogo se puede cachear.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>en toda justificación</b>. La última oración de cada respuesta de
        arquitectura tendría que empezar con "<b>el costo de esta decisión es…</b>".</p>

        <h1 class="sec">Preguntas para autoevaluarme</h1>
        <p class="mini">Dos por sección, 26 en total. Tapá las respuestas (están en la hoja siguiente) y contestá <b>en voz alta</b>,
        como si fuera oral. Si no podés explicarlo sin leer, todavía no lo sabés. Lo que importa no es acertar la
        palabra: es poder <b>justificar</b>.</p>

        <div class="autoeval">
          <h2>1 · Datos: las piezas</h2>
          <ol>
            <li>El enunciado dice: "cada punto tiene <b>horarios de acceso por día de la semana, con una o más franjas por día</b>". ¿Cuántas entidades salen de esa frase y por qué no alcanza con dos columnas en el punto?</li>
            <li>Tenés <code>MODULO</code> con un N° de serie único. ¿Qué poner de clave primaria y por qué, y dónde queda el N° de serie?</li>
          </ol>

          <h2>2 · Formas normales</h2>
          <ol start="3">
            <li>Tu compañera dice que 1FN es que no haya dos datos en un campo (como nombre y apellido) y vos pensabas que era no mezclar cosas distintas en una tabla. ¿Quién tiene razón y cuál es el criterio que zanja la discusión?</li>
            <li>Ves una tabla con <code>cuit_remitente</code>, <code>razon_social_remitente</code> y <code>rubro_remitente</code>. ¿Qué forma normal se viola, cómo se llama el problema y cómo se corrige?</li>
          </ol>

          <h2>3 · Desnormalización</h2>
          <ol start="5">
            <li>¿Cuál es la diferencia entre desnormalizar por performance y por consistencia, en términos de qué pasa con la copia cuando el original cambia?</li>
            <li>Una factura muestra hoy un precio distinto al que pagó el cliente hace dos meses. ¿Qué falta en el modelo y por qué versionar el precio no alcanza si el área comercial corrige la fila existente?</li>
          </ol>

          <h2>4 · ORM y NoSQL</h2>
          <ol start="7">
            <li>¿Qué es el impedance mismatch? Nombrá dos de los cuatro choques y cómo los resuelve el ORM.</li>
            <li>El sistema registra millones de eventos de sensores (apertura, cierre, temperatura) y también cobros con tarjeta. ¿Qué motor usarías para cada uno y por qué?</li>
          </ol>

          <h2>5 · Bases</h2>
          <ol start="9">
            <li>Si entrás a un sitio y el navegador tarda en empezar a cargar, ¿qué pasos ocurrieron antes de que el servidor reciba tu pedido?</li>
            <li>El servidor te contesta <b>404</b> y en otro caso <b>500</b>. ¿De quién es el problema en cada uno, y por qué no da lo mismo?</li>
          </ol>

          <h2>6 · Escalar</h2>
          <ol start="11">
            <li>Te dicen "comprale más memoria al servidor" y vos propones otra cosa. ¿Cuál, y qué <b>dos</b> ventajas tiene que la otra opción no da?</li>
            <li>Pasás de 1 a 3 instancias y los usuarios empiezan a perder la sesión al azar. ¿Por qué pasa y cuáles son las dos formas de arreglarlo?</li>
          </ol>

          <h2>7 · Velocidad</h2>
          <ol start="13">
            <li>El enunciado dice "los videos saturan el ancho de banda del servidor". ¿Qué dos piezas agregás y qué hace cada una?</li>
            <li>Vas a cachear un listado. ¿Qué tres decisiones tenés que tomar y qué resignás al cachear?</li>
          </ol>

          <h2>8 · Comunicación</h2>
          <ol start="15">
            <li>¿Cuándo usás una <b>cola</b> y cuándo <b>pub/sub</b>? Dá un ejemplo de cada uno.</li>
            <li>El broker reentrega un mensaje y al cliente le cobran dos veces. ¿Cómo se llama lo que faltó y cómo se implementa?</li>
          </ol>

          <h2>9 · Estructura</h2>
          <ol start="17">
            <li>Equipo de 6 personas, 4 meses, un servicio recibe 8 veces más tráfico que el resto. ¿Qué arquitectura propones y cómo resolvés el tema del tráfico?</li>
            <li>¿Por qué "dos microservicios que comparten la base de datos" es la peor opción de todas?</li>
          </ol>

          <h2>10 · Clientes</h2>
          <ol start="19">
            <li>La misma funcionalidad tiene que estar en web y en app móvil. ¿Qué tipo de cliente eliges y por qué?</li>
            <li>Validás el formulario en el navegador. ¿Alcanza? ¿Por qué?</li>
          </ol>

          <h2>11 · Seguridad</h2>
          <ol start="21">
            <li>¿Por qué una contraseña se <b>hashea</b> y un número de documento se puede <b>cifrar</b>? ¿Cuál es la diferencia?</li>
            <li>El sistema maneja historias clínicas. ¿Cuáles son las <b>cuatro</b> patas de tu respuesta de seguridad?</li>
          </ol>

          <h2>12 · Observabilidad</h2>
          <ol start="23">
            <li>El promedio de respuesta es 180 ms y los usuarios se quejan de que está lento. ¿Qué número mirás y qué concluís?</li>
            <li>Los tres componentes escalan bien y la latencia sigue alta. ¿Cuál es el <b>primer</b> paso y por qué no es agregar servidores?</li>
          </ol>

          <h2>15 · Atributos de calidad</h2>
          <ol start="25">
            <li>¿Qué diferencia hay entre un requisito funcional y un atributo de calidad? ¿Por qué la arquitectura se justifica con los segundos?</li>
            <li>Nombrá tres compromisos (<i>trade-offs</i>) con la forma "si querés X resignás Y".</li>
          </ol>
        </div>

        <h1 class="sec">Respuestas</h1>
        <p class="mini">No tienen que salir textuales: si dijiste lo mismo con otras palabras, está bien. Lo que
        <b>sí</b> tiene que estar es la justificación.</p>

        <div class="autoeval">
          <h2>1 · Datos: las piezas</h2>
          <ol>
            <li><b>Una entidad nueva:</b> <code>HORARIO_ACCESO (id, id_punto FK, dia_semana, hora_desde, hora_hasta)</code>. No alcanza con dos columnas en PUNTO_RETIRO porque el enunciado dice "<b>una o más franjas por día</b>": si ponés <code>hora_desde</code> y <code>hora_hasta</code> en el punto, solo podés guardar <b>una</b> franja, y si ponés <code>franja1_desde, franja2_desde…</code> armás un <b>grupo repetitivo</b> que viola 1FN. Cardinalidad <b>(1,N) obligatoria</b> desde el punto. El reflejo general: <b>"uno o más" siempre significa entidad aparte</b>.</li>
            <li><b>PK subrogada</b> (<code>id_modulo</code>, entero autoincremental) y el N° de serie como <b>UNIQUE NOT NULL</b>. Motivo: el N° de serie es una <b>clave natural</b> y podría cambiar (se reemplaza el equipo, se corrige una carga), y si fuera PK ese cambio habría que <b>propagarlo a todas las tablas</b> que lo referencian. Además es texto largo, más lento de comparar e indexar que un entero. Marcarlo UNIQUE conserva la restricción que el enunciado pide con la palabra "<b>único</b>", que es justamente lo que se evalúa.</li>
          </ol>

          <h2>2 · Formas normales</h2>
          <ol start="3">
            <li><b>Tu compañera está más cerca, pero las dos ideas se arreglan con el mismo criterio.</b> 1FN es sobre <b>el contenido de cada celda</b>: un solo valor, sin listas y sin columnas numeradas. No es sobre "qué entidades van en qué tabla" — eso lo resuelven 2FN y 3FN. Ahora, "<b>atómico</b>" no significa indivisible en abstracto, significa <b>indivisible para este dominio</b>. El criterio que zanja la discusión: <b>si vas a necesitar buscar, ordenar o filtrar por una parte del valor, esa parte tiene que ser su propia columna</b>. Por eso latitud y longitud van en dos columnas (hay que calcular distancias), y por eso nombre y apellido van separados <b>si</b> el sistema ordena por apellido — y pueden ir juntos si nunca se usan por separado.</li>
            <li>Se viola la <b>tercera forma normal</b>. El problema se llama <b>dependencia transitiva</b>: <code>razon_social</code> y <code>rubro</code> no dependen de la clave de la tabla, dependen de <code>cuit_remitente</code>, que es un atributo <b>no clave</b>. Consecuencia: la razón social se repite en cada fila del mismo comercio y una corrección deja filas contradictorias (<b>anomalía de modificación</b>). Se corrige creando la entidad <code>COMERCIO_REMITENTE</code> (PK el CUIT o un id subrogado, con razón social y rubro) y dejando en la tabla original <b>solo la FK</b>. La pista visual para detectarlo: <b>tres columnas con el mismo apellido</b> casi siempre son una entidad escondida.</li>
          </ol>

          <h2>3 · Desnormalización</h2>
          <ol start="5">
            <li>Es <b>exactamente al revés</b> en las dos. En la de <b>performance</b>, la copia <b>debe mantenerse sincronizada</b> con el original (trigger, evento, recálculo): si el original cambia y la copia no, eso es un <b>error</b> que hay que reconciliar. En la de <b>consistencia</b>, la copia es un <b>snapshot inmutable</b> y <b>jamás</b> debe actualizarse: que difiera del valor actual <b>es lo correcto</b>, porque representa lo que valía en ese momento. Si alguien "sincroniza" un snapshot, rompe justo lo que vino a resolver.</li>
            <li>Falta <b>congelar el valor aplicado</b> del lado de la operación: la factura guarda una <b>referencia</b> al precio (<code>id_tarifa</code>, <code>id_producto</code>) y lo <b>recalcula</b> al mostrarse, en vez de guardar <code>precio_aplicado</code>. Se agregan en la entidad de la operación las columnas del snapshot (precio unitario aplicado, cargo fijo, cantidad, importe), y el comprobante se arma sin volver a leer la tabla de precios. <b>Versionar no alcanza</b> porque versionar funciona cuando cada cambio <b>crea una fila nueva</b>: si el área comercial <b>corrige la fila existente manteniendo su identificación</b>, la referencia sigue apuntando a la misma fila y lee el valor nuevo. Es desnormalización <b>por consistencia</b>.</li>
          </ol>

          <h2>4 · ORM y NoSQL</h2>
          <ol start="7">
            <li>Es el <b>desencuentro</b> entre el modelo de objetos y el modelo relacional: no tienen las mismas piezas, así que la traducción nunca es perfecta. Dos de los cuatro: (1) <b>Identidad</b> — dos objetos son el mismo si ocupan el mismo lugar en memoria, dos filas si tienen la misma PK; el ORM lleva un registro de qué objeto corresponde a qué clave para no armar dos copias del mismo dato. (2) <b>Herencia</b> — existe en objetos y <b>no existe</b> en tablas; el ORM la mapea con una de tres estrategias (tabla única, tabla por clase concreta o tabla por subclase), eligiendo entre velocidad e integridad. Los otros dos son <b>asociaciones</b> (la flecha del objeto puede ser unidireccional, la FK es simétrica) y <b>tipos y estructura</b> (listas y objetos anidados contra columnas planas).</li>
            <li><b>Los cobros, en relacional</b>: hay <b>dinero</b>, así que se necesitan transacciones <b>ACID</b> (o pasa todo o no pasa nada), integridad referencial y consistencia inmediata. No es negociable. <b>Los eventos de sensores, en NoSQL columnar o de series de tiempo</b> (Cassandra, por ejemplo): son millones, de estructura simple y fija, se escriben muchísimo, se leen por <b>rango de fechas</b> y no necesitan transacciones ni joins. Esto se llama <b>persistencia políglota</b>: cada dato en el motor que le conviene, en vez de forzar todo a uno solo. El reflejo para el parcial: <b>si hay plata, reservas o stock → relacional; si hay eventos, mediciones o caché → hay lugar para NoSQL</b>.</li>
          </ol>

          <h2>5 · Bases</h2>
          <ol start="9">
            <li><b>Resolución de nombre + conexión.</b> Primero el navegador le pregunta al <b>DNS</b> qué IP corresponde a ese nombre (si no lo tiene cacheado). Con la IP, abre una conexión al <b>puerto</b> 443, hace el <b>handshake TLS</b> —certificado y clave de sesión— y recién entonces manda la <b>petición HTTP</b> con método, dirección y cabeceras. Si lo que tarda es esta parte, el problema no es tu código.</li>
            <li><b>404 = el pedido está mal; 500 = el servidor está mal.</b> El 404 es de la familia <b>4xx</b>: culpa del cliente, pidió algo que no existe. El 500 es <b>5xx</b>: el pedido estaba bien y el servidor explotó. No da lo mismo porque el 4xx <b>no</b> se reintenta (va a fallar igual) y el 5xx <b>sí</b>; y porque la métrica de errores que mide confiabilidad cuenta <b>5xx</b>, no 4xx.</li>
          </ol>

          <h2>6 · Escalar</h2>
          <ol start="11">
            <li><b>Escalado horizontal</b>: más instancias detrás de un balanceador, en vez de una máquina más grande. Las dos ventajas: (1) <b>no tiene techo</b> —siempre se puede sumar otra, mientras que la máquina más potente del mercado es un límite físico—, y (2) <b>da disponibilidad</b>: el vertical deja un único servidor que si se cae, se cae todo. Condición: el sistema tiene que ser <b>stateless</b>.</li>
            <li>Porque la sesión está guardada <b>en la memoria de una instancia</b> (stateful) y el balanceador te manda a otra, que no la tiene. Se arregla (1) <b>sacando la sesión afuera</b>, a una memoria compartida como Redis, o (2) usando <b>JWT</b>, o sea un token firmado donde los datos viajan con el cliente y el servidor no guarda nada. El parche de <b>sticky sessions</b> funciona pero es malo: si esa instancia muere, perdés la sesión igual.</li>
          </ol>

          <h2>7 · Velocidad</h2>
          <ol start="13">
            <li><b>Object storage + CDN.</b> El object storage saca los archivos de la base y del servidor: en la base queda sólo <b>la dirección</b> del archivo. La CDN los sirve desde el nodo más cercano al usuario, así que <b>los bytes los paga la CDN</b> y el ancho de banda de tu servidor deja de ser el cuello de botella. De paso baja la latencia porque el contenido viaja menos.</li>
            <li>(1) <b>Qué</b> cacheo: lo que se pide mucho y cambia poco, nunca datos personales en una caché compartida. (2) <b>Cuánto dura</b> (TTL): segundos para un listado, días para un archivo. (3) <b>Cómo lo invalido</b> antes de que venza: borrándolo cuando el dato cambia, o versionando el nombre. Lo que resigno es <b>consistencia</b>: durante el TTL puedo estar mostrando un dato viejo, y lo acepto explícitamente.</li>
          </ol>

          <h2>8 · Comunicación</h2>
          <ol start="15">
            <li><b>Cola:</b> el mensaje lo procesa <b>uno</b> de los consumidores — es reparto de trabajo. Ejemplo: generar 5.000 PDFs, con tres consumidores agarrando de la misma cola. <b>Pub/sub:</b> el evento lo reciben <b>todos</b> los suscriptos — es difusión de un hecho. Ejemplo: <code>PedidoConfirmado</code> y, con el mismo evento, Facturación factura, Notificaciones manda el mail y Estadísticas suma uno, sin que el que publicó los conozca.</li>
            <li>Faltó <b>idempotencia</b>. El broker garantiza <b>al menos una</b> entrega, no exactamente una, así que el consumidor tiene que dar <b>el mismo resultado</b> si procesa el mensaje dos veces. Se implementa con una <b>clave única</b> por mensaje que se guarda al procesarlo: si la clave ya está, se descarta y se contesta OK. Se completa con <b>reintentos con espera creciente</b> y una <b>DLQ</b> para lo que falla siempre.</li>
          </ol>

          <h2>9 · Estructura</h2>
          <ol start="17">
            <li><b>Monolito modular</b>, con límites por dominio. Con 6 personas y 4 meses, microservicios se comen el plazo en infraestructura (despliegues, trazas, consistencia eventual). El tráfico desparejo se resuelve <b>escalando el monolito horizontalmente</b> con balanceador, más <b>caché</b> para las consultas repetidas y <b>cola</b> para lo que no necesita respuesta inmediata. Y queda dicho: el módulo exigido está aislado, así que <b>se puede extraer como servicio después</b> sin reescribir.</li>
            <li>Porque es un <b>monolito distribuido</b>: tiene la complejidad de la red (latencia, fallas parciales, despliegues coordinados) <b>y</b> el acople del monolito (un cambio de esquema rompe al otro servicio, no se puede desplegar independiente). Perdés las dos ventajas y te quedás con las dos desventajas. La regla es <b>una base por servicio</b>; si uno necesita un dato del otro, <b>se lo pide</b>.</li>
          </ol>

          <h2>10 · Clientes</h2>
          <ol start="19">
            <li><b>Cliente liviano desacoplado</b>, o SPA si hay mucha interacción: lo clave es que la lógica de negocio quede en una <b>API REST</b> y que el frontend sólo consuma datos. Así la <b>misma API</b> sirve para web, para la app y para terceros <i>(reutilización, interoperabilidad)</i>, y se puede cambiar un canal sin tocar el otro <i>(modificabilidad)</i>. Si el enunciado pide cámara, GPS o notificaciones, la app va nativa o híbrida, pero contra la misma API.</li>
            <li><b>No alcanza.</b> La validación del navegador es por <b>comodidad</b> del usuario —avisa rápido, evita un viaje al servidor— pero cualquiera puede llamar a la API directo, sin pasar por tu pantalla, o editar el JavaScript desde la consola. Todo lo que importa se <b>revalida en el servidor</b>. Lo mismo vale para los permisos: esconder un botón <b>no es</b> autorización.</li>
          </ol>

          <h2>11 · Seguridad</h2>
          <ol start="21">
            <li>Porque la contraseña <b>no hace falta recuperarla</b>, sólo comparar: el <b>hash</b> es irreversible y por eso, si te roban la base, no se llevan las contraseñas. El documento <b>sí</b> hay que poder leerlo después (mostrarlo, facturar), así que se <b>cifra</b>, que es reversible con la clave. Diferencia en una línea: <b>cifrar es ida y vuelta, hashear es sólo ida</b>. Además la contraseña va con <b>sal</b> y con un algoritmo lento a propósito (bcrypt o Argon2), nunca MD5.</li>
            <li>(1) <b>Cifrado en tránsito</b>: HTTPS/TLS en todo el camino. (2) <b>Cifrado en reposo</b>: la base y los respaldos cifrados, y los adjuntos con direcciones que vencen. (3) <b>Control de acceso por roles</b>, verificado en el servidor en cada pedido, con el principio de <b>mínimo privilegio</b>. (4) <b>Registro de auditoría</b>: una tabla con usuario, acción, entidad, fecha y dato anterior, para saber <b>quién vio o cambió qué</b>. La cuarta es la que casi todos se olvidan y es la que piden las normativas de datos de salud.</li>
          </ol>

          <h2>12 · Observabilidad</h2>
          <ol start="23">
            <li>El <b>p95</b> y el <b>p99</b>. El promedio esconde la cola de la distribución: puede dar 180 ms con un p95 de 4 segundos, o sea que <b>uno de cada veinte</b> pedidos tarda 4 s — y ése es el usuario que se queja. La frase: "el promedio está bien pero la cola está mal, hay que mirar percentiles". Además hay que separar la latencia de los pedidos que <b>fallaron</b>, porque un error instantáneo baja el promedio y te engaña.</li>
            <li><b>Trazas distribuidas.</b> Si los tres componentes escalan bien, el problema no es capacidad de cómputo: es un <b>tramo</b> específico del recorrido, casi siempre un recurso compartido que no escala con ellos —la base de datos, una consulta sin índice, una llamada sincrónica a un tercero—. Agregar servidores no sirve porque <b>multiplica la presión sobre ese mismo cuello de botella</b>. Primero se mide dónde se va el tiempo (traza con identificador único propagado en las cabeceras), y recién después se decide si es índice, caché, réplica de lectura o pasar la llamada a asincrónica.</li>
          </ol>

          <h2>15 · Atributos de calidad</h2>
          <ol start="25">
            <li>El <b>requisito funcional</b> es <b>qué</b> hace el sistema ("registrar un envío"); el <b>atributo de calidad</b> es <b>cómo</b> lo hace ("en menos de 2 s con 500 usuarios simultáneos"). La arquitectura se justifica con los segundos porque <b>cualquier</b> arquitectura cumple los funcionales —hasta un solo archivo gigante registra un envío—, así que lo único que distingue una decisión de otra es el atributo que favorece y el que resigna.</li>
            <li>(1) Si querés <b>performance</b> con caché, resignás <b>consistencia</b>: durante el TTL mostrás datos viejos. (2) Si querés <b>escalabilidad</b> granular con microservicios, resignás <b>simplicidad</b> y pagás costo operativo: red, trazas, consistencia eventual. (3) Si querés <b>disponibilidad</b> con redundancia, resignás <b>costo</b>: cada nueve extra multiplica el gasto. (Y de yapa: si querés <b>salir rápido</b> con un monolito, resignás escalabilidad granular más adelante.)</li>
          </ol>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Lo que sigue</div>
          <p>Si estas 26 las contestás sin mirar, lo que sigue es <b>aplicarlo</b>: resolvé el parcial real de 2026
          en papel, con el reloj, antes de ver la solución. Esa es la parte que de verdad entrena.</p>
          <button class="btn" data-go="p2-parcial-2026" type="button">Ir al parcial real resuelto</button>
          <button class="btn" data-go="p2-imprimible" type="button">Resumen imprimible (consulta rápida)</button>
        </div>
      `;
    },
  });
})();
