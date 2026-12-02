/* ============================================================
   P1 · Apunte completo del PRIMER parcial
   Modelo de Dominio (POO, SOLID, patrones) + Arquitectura Parte I
   Mismo formato que el apunte de 2do parcial: qué es · ejemplo ·
   cómo funciona · pros/contras con el atributo entre paréntesis ·
   cuándo lo nombrás en el parcial.
   ============================================================ */
(function () {
  "use strict";
  const APP = window.APP;

  APP.register({
    id: "p1-fundamentos",
    title: "📘 Apunte completo (1er parcial)",
    tag: "📘",
    group: "Apunte y guía (P1)",
    resumen: "El apunte principal del 1er parcial: dominio, patrones y arquitectura I, desde cero",
    keywords: ["poo", "clase", "objeto", "herencia", "composicion", "polimorfismo", "encapsulamiento", "solid", "srp", "ocp", "lsp", "isp", "dip", "patrones", "adapter", "builder", "singleton", "composite", "facade", "strategy", "factory", "observer", "state", "template method", "command", "code smell", "cualidad de diseno", "atributo de calidad", "cliente servidor", "http", "api rest", "capas", "biblioteca", "framework", "sdk", "uml", "diagrama de clases", "diagrama de secuencia", "diagrama de componentes", "diagrama de despliegue", "sincronismo", "asincronismo", "broker", "pubsub", "orquestacion", "coreografia", "saga", "edge", "testing", "seguridad", "owasp", "jwt", "autoevaluacion"],
    render(el) {
      el.classList.add("modelo-print");
      el.innerHTML = `
        <div class="page-head">
          <div class="page-kicker">Apunte completo del 1er parcial</div>
          <h1>Dominio y Arquitectura I, explicados desde cero</h1>
          <p class="lead">El apunte principal del <b>primer</b> parcial: modelo de dominio (POO, SOLID, los 11
          patrones del temario) y arquitectura parte I (cliente-servidor, HTTP, API REST, capas, UML, integración,
          testing y seguridad), con analogías de la vida real y, en cada concepto, <b>qué frase del enunciado lo
          dispara</b>. Mismo formato que el apunte del segundo parcial.</p>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Para imprimir</div>
          <p>Se imprime con cada sección en hoja nueva y el índice adelante.</p>
          <button class="btn js-print" type="button">Imprimir el apunte completo (A4)</button>
        </div>

        <div class="callout key">
          <div class="callout-title">Cómo usar este apunte</div>
          <p>Cada concepto tiene siempre las mismas seis partes: <b>qué es</b> en una frase ·
          <b>ejemplo</b> de la vida real · <b>cómo funciona</b> paso a paso · <b>pros y contras</b> con el atributo de
          calidad entre paréntesis · <b>cuándo lo nombrás en el parcial</b>, o sea qué frase del enunciado lo dispara.
          Lo más valioso para el examen es esa última parte: es la que traduce <b>enunciado → respuesta</b>.</p>
          <p class="mini">Las secciones están en orden de dependencia: cada una usa lo de la anterior. Los patrones en
          particular se entienden mucho mejor si ya viste SOLID — casi todos existen para cumplir OCP o DIP.</p>
        </div>

        <h2 id="indice-fund-p1">Índice</h2>
        <p class="mini"><b>Parte A — Modelo de Dominio</b> · <b>Parte B — Arquitectura Parte I</b>.</p>
        <div class="indice-fund">
          <div>
            <h4>A1 · POO para modelar</h4>
            <ol>
              <li>Clase, atributo y método</li>
              <li>Encapsulamiento</li>
              <li>Herencia vs. composición</li>
              <li>Polimorfismo</li>
              <li>Interfaz vs. clase abstracta</li>
              <li>Entidad vs. value object</li>
            </ol>
          </div>
          <div>
            <h4>A2 · Cualidades y code smells</h4>
            <ol>
              <li>Cualidad de diseño vs. atributo de calidad</li>
              <li>Acoplamiento y cohesión</li>
              <li>Code smells frecuentes</li>
            </ol>
          </div>
          <div>
            <h4>A3 · Principios SOLID</h4>
            <ol>
              <li>S — Single Responsibility</li>
              <li>O — Open/Closed</li>
              <li>L — Liskov Substitution</li>
              <li>I — Interface Segregation</li>
              <li>D — Dependency Inversion</li>
            </ol>
          </div>
          <div>
            <h4>A4 · Patrones creacionales</h4>
            <ol>
              <li>Builder</li>
              <li>Singleton</li>
              <li>Simple Factory y Factory Method</li>
            </ol>
          </div>
          <div>
            <h4>A5 · Patrones estructurales</h4>
            <ol>
              <li>Adapter</li>
              <li>Composite</li>
              <li>Facade</li>
            </ol>
          </div>
          <div>
            <h4>A6 · Patrones de comportamiento</h4>
            <ol>
              <li>Strategy</li>
              <li>Observer</li>
              <li>State</li>
              <li>Template Method</li>
              <li>Command</li>
            </ol>
          </div>
          <div>
            <h4>A7 · Elegir y justificar un patrón</h4>
            <ol>
              <li>Cómo justificar un patrón</li>
              <li>Confusiones típicas entre patrones</li>
            </ol>
          </div>
          <div>
            <h4>B8 · Cliente-servidor y la web</h4>
            <ol>
              <li>Cliente y servidor</li>
              <li>Anatomía de un request HTTP</li>
              <li>Verbos e idempotencia</li>
              <li>Códigos de estado</li>
              <li>API REST</li>
            </ol>
          </div>
          <div>
            <h4>B9 · Cómo se arma el backend</h4>
            <ol>
              <li>Arquitectura en capas</li>
              <li>Repository</li>
              <li>Biblioteca vs. framework</li>
              <li>SDK</li>
            </ol>
          </div>
          <div>
            <h4>B10 · Diagramas UML</h4>
            <ol>
              <li>Diagrama de clases</li>
              <li>Diagrama de secuencia</li>
              <li>Diagrama de componentes</li>
              <li>Diagrama de despliegue</li>
            </ol>
          </div>
          <div>
            <h4>B11 · Comunicación entre sistemas</h4>
            <ol>
              <li>Sincronismo vs. asincronismo</li>
              <li>Cron (tareas programadas)</li>
              <li>Los cuatro patrones de comunicación</li>
              <li>Message broker</li>
              <li>Orquestación vs. coreografía</li>
              <li>Saga</li>
            </ol>
          </div>
          <div>
            <h4>B12 · Edge y disponibilidad</h4>
            <ol>
              <li>Edge computing</li>
              <li>Disponibilidad, en profundidad</li>
            </ol>
          </div>
          <div>
            <h4>B13 · Testing</h4>
            <ol>
              <li>Tipos de prueba y la pirámide</li>
              <li>Mocking y dobles de prueba</li>
              <li>Validación vs. verificación</li>
            </ol>
          </div>
          <div>
            <h4>B14 · Seguridad</h4>
            <ol>
              <li>La tríada CIA</li>
              <li>Autenticación vs. autorización</li>
              <li>Hashing y cifrado</li>
              <li>Modelos de control de acceso</li>
              <li>JWT, OAuth2 y OIDC</li>
              <li>OWASP Top 10</li>
            </ol>
          </div>
          <div>
            <h4>Extra</h4>
            <ol>
              <li>Preguntas para autoevaluarme</li>
              <li>Respuestas</li>
            </ol>
          </div>
        </div>

        <h1 class="sec">Sección 1 · POO para modelar</h1>
        <p class="mini"><b>Por qué esta parte va primero:</b> el punto de dominio se corrige por <b>dos cosas</b>: el
        diagrama y la justificación. Sin estos seis conceptos bien entendidos, no hay justificación posible, por más
        patrones que sepas de memoria.</p>

        <h2>Clase, atributo y método</h2>
        <p><b>Qué es:</b> una <b>clase</b> es el molde; un <b>objeto</b> es una cosa hecha con ese molde; los
        <b>atributos</b> son sus datos y los <b>métodos</b> son lo que sabe hacer.</p>
        <p><b>Ejemplo:</b> el molde de hacer alfajores y los alfajores en sí. El molde (<b>clase</b>) define "tiene
        tapa, relleno y baño" y "se puede partir al medio". Cada alfajor horneado (<b>objeto</b> o <b>instancia</b>)
        tiene su propio relleno (<b>atributo</b>: puede ser dulce de leche o chocolate) pero <b>todos comparten</b> la
        capacidad de partirse al medio (<b>método</b>).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Identificás un <b>sustantivo</b> del dominio que tiene datos propios y se repite ("alfajor", "pedido", "usuario"): es candidato a clase.</li>
          <li>Le das <b>atributos</b>: lo que necesitás saber de cada instancia.</li>
          <li>Le das <b>métodos</b>: lo que esa clase sabe hacer con sus propios datos — no lo que <i>otro</i> le hace.</li>
          <li>Creás instancias (objetos) con <code>new</code>: cada una con sus propios valores de atributo, pero el mismo comportamiento.</li>
        </ol>
        <p class="mini"><b>El error que se corrige seguido:</b> poner un método en la clase equivocada. Si
        <code>calcularDescuento()</code> necesita los datos del <code>Pedido</code>, va en <code>Pedido</code>, no en
        una clase aparte que recibe el pedido como parámetro y lo manosea desde afuera — eso rompe encapsulamiento.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en cada entidad del diagrama de dominio. Es la base de todo lo
        demás: si la clase está mal armada, lo que sigue (patrones, relaciones) se construye sobre algo roto.</p>

        <h2>Encapsulamiento</h2>
        <p><b>Qué es:</b> que los datos de un objeto <b>no se toquen directo desde afuera</b>: se accede y se modifica
        sólo a través de sus propios métodos.</p>
        <p><b>Ejemplo:</b> el tanque de nafta de un auto. No metés la mano y sacás nafta con un balde: hay una
        <b>tapa con llave</b> y un <b>surtidor</b> que son la única forma permitida de cargar o sacar combustible. El
        auto controla cómo se usa su propio tanque — no cualquiera puede alterar el nivel sin pasar por ese control.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Los atributos se declaran <code>private</code>: nadie de afuera los lee ni los escribe directo.</li>
          <li>Se exponen <b>métodos públicos</b> para interactuar: <code>getSaldo()</code>, <code>depositar(monto)</code>.</li>
          <li>Esos métodos <b>validan</b> antes de cambiar el estado: <code>depositar(-50)</code> puede rechazarse adentro, algo que un atributo público nunca podría impedir.</li>
          <li>El objeto queda <b>siempre en un estado válido</b>, porque es el único que puede cambiarse a sí mismo.</li>
        </ol>
        <p><b>Pros:</b> nadie deja al objeto en un estado inválido desde afuera <i>(integridad)</i> · podés cambiar
        cómo se guarda un dato por dentro sin romper a quien lo usa <i>(mantenibilidad)</i>.</p>
        <p><b>Contras:</b> agrega una capa de métodos get/set que a veces se siente repetitiva → se mitiga generando
        esos métodos con el IDE y reservando la validación para donde realmente importa.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando justifiques por qué un atributo es privado, o por qué una
        regla de negocio vive <b>adentro</b> de la clase y no en un <code>if</code> externo que la manosea.</p>

        <h2>Herencia vs. composición</h2>
        <p><b>Qué es:</b> dos formas de reutilizar comportamiento entre clases. <b>Herencia</b> es "es un": la
        subclase <b>es</b> un tipo de la clase padre. <b>Composición</b> es "tiene un": una clase usa a otra como
        pieza, sin ser ella.</p>
        <p><b>Ejemplo:</b> un auto. "Un <b>Auto Eléctrico</b> <b>es un</b> Vehículo" → herencia, porque
        <b>siempre</b> y <b>en todo contexto</b> un auto eléctrico se comporta como un vehículo. Pero "un Auto
        <b>tiene un</b> Motor" → composición: el motor no es un auto, es una pieza que el auto usa, y se puede
        <b>cambiar</b> de motor sin dejar de ser auto.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Preguntate: "¿<b>B es un tipo de</b> A, siempre?" Si la respuesta es sí sin excepciones, es herencia.</li>
          <li>Si en cambio "B <b>usa</b> o <b>tiene</b> a C, pero C podría cambiarse o faltar", es composición: una referencia de un objeto a otro.</li>
          <li>Con herencia, la subclase <b>hereda todo</b> lo público/protegido del padre automáticamente.</li>
          <li>Con composición, la clase que compone <b>delega</b> explícitamente: le pide a su pieza que haga el trabajo (<code>motor.arrancar()</code>).</li>
        </ol>
        <p class="mini"><b>El error de diseño más común del parcial:</b> usar herencia para "ahorrarse código" cuando
        la relación real es "tiene", no "es". Un <code>Pedido</code> que hereda de <code>Cliente</code> porque
        "así uso los mismos atributos" está mal: un pedido <b>no es</b> un cliente. Lo correcto es que
        <code>Pedido</code> <b>tenga</b> un <code>Cliente</code> (composición/asociación).</p>
        <p><b>Pros de composición sobre herencia:</b> podés <b>cambiar la pieza en tiempo de ejecución</b>
        <i>(flexibilidad)</i> · evita jerarquías rígidas de muchos niveles <i>(mantenibilidad)</i> · es la base de
        Strategy, State y Composite, que son "composición con una interfaz en el medio".</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en <b>cada</b> relación del diagrama de clases, justo al decidir si
        es una flecha de herencia (triángulo hueco) o una asociación/composición (línea con rombo).</p>

        <h2>Polimorfismo</h2>
        <p><b>Qué es:</b> que <b>el mismo mensaje</b> ("hacé tu sonido") produzca <b>comportamientos distintos</b>
        según el objeto concreto que lo reciba, sin que quien lo pide sepa de cuál se trata.</p>
        <p><b>Ejemplo:</b> apretar "play" en cualquier reproductor. El botón es siempre el mismo gesto, pero un
        tocadiscos, un reproductor de CD y un celular <b>hacen cosas internas completamente distintas</b> para lograr
        lo mismo: sonar. Vos apretás "play" sin saber ni importarte el mecanismo interno.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Varias clases <b>implementan la misma interfaz</b> (o heredan del mismo padre) y cada una define el método a su manera.</li>
          <li>El código que las usa programa <b>contra la interfaz</b>, nunca contra la clase concreta: <code>Forma f = ...; f.calcularArea();</code></li>
          <li>En tiempo de ejecución, <b>se ejecuta la versión correcta</b> según el tipo real del objeto, sin un <code>if</code> que pregunte "¿sos un Círculo o un Cuadrado?".</li>
          <li>Agregar una forma nueva es agregar una clase que implementa la interfaz — el código que la usa <b>no cambia</b>.</li>
        </ol>
        <p><b>Pros:</b> elimina los <code>if/else</code> gigantes que preguntan por el tipo <i>(mantenibilidad)</i> ·
        agregar un caso nuevo no toca el código existente <i>(extensibilidad, cumple OCP)</i>.</p>
        <p><b>Contras:</b> para seguir el flujo real hay que saltar entre varias clases pequeñas en vez de leer un
        único método largo → se mitiga con nombres claros y buena documentación de la interfaz.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> es <b>el mecanismo</b> detrás de Strategy, State, Template Method y
        Factory Method. Cuando justifiques cualquiera de esos cuatro, el polimorfismo es la razón técnica de fondo.</p>

        <h2>Interfaz vs. clase abstracta</h2>
        <p><b>Qué es:</b> dos formas de declarar "esto es lo que tenés que saber hacer", sin decir cómo. La
        <b>interfaz</b> es un contrato puro; la <b>clase abstracta</b> es un contrato que además puede traer algo de
        código ya hecho.</p>
        <p><b>Ejemplo:</b> una interfaz es como el <b>examen de manejo</b>: te dice qué tenés que poder hacer
        (estacionar, frenar, girar), sin importar <b>cómo</b> aprendiste ni en qué auto. Una clase abstracta es como
        una <b>autoescuela con clases teóricas ya dictadas</b>: te da parte del conocimiento hecho (la teoría es
        igual para todos) pero <b>las prácticas las hacés vos</b>, distintas según el auto.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Interfaz:</b> sólo declara métodos (sin cuerpo). Una clase puede implementar <b>varias</b> interfaces a la vez.</li>
          <li><b>Clase abstracta:</b> puede tener métodos <b>ya implementados</b> (compartidos) y métodos <b>abstractos</b> (sin implementar, obligatorios para la subclase). Una clase sólo puede heredar de <b>una</b> clase abstracta.</li>
          <li>Elegís interfaz cuando el <b>contrato</b> es lo único en común entre clases que, por lo demás, no se parecen.</li>
          <li>Elegís clase abstracta cuando además del contrato hay <b>código compartido</b> real entre las subclases (es la base de Template Method).</li>
        </ol>
        <p class="mini"><b>La pregunta que resuelve la duda:</b> "¿hay código que se <b>repetiría igual</b> en todas
        las implementaciones?" Si sí, clase abstracta (para no duplicarlo). Si no, interfaz.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> al definir el contrato de un patrón (Strategy, Observer, Adapter
        casi siempre van con interfaz; Template Method <b>necesita</b> clase abstracta por definición).</p>

        <h2>Entidad vs. value object</h2>
        <p><b>Qué es:</b> una <b>entidad</b> tiene identidad propia — dos entidades con los mismos datos son
        <b>igual dos cosas distintas</b>. Un <b>value object</b> se define <b>sólo por su valor</b> — dos VO con los
        mismos datos <b>son el mismo</b>, a efectos prácticos.</p>
        <p><b>Ejemplo:</b> dos billetes de $1000 son <b>intercambiables</b>: no importa cuál de los dos tenés, valen
        lo mismo (value object: el "dinero" se define por su monto). Pero dos personas con el mismo nombre y la misma
        edad <b>no son la misma persona</b>: cada una tiene su propia identidad, aunque sus datos coincidan
        (entidad).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Preguntate: "si dos instancias tienen <b>exactamente los mismos valores</b>, ¿son la misma cosa o dos cosas iguales?"</li>
          <li>Si son <b>la misma</b> (intercambiables), es un <b>value object</b>: <code>Dinero</code>, <code>Dirección</code>, <code>Coordenada</code>, <code>RangoDeFechas</code>.</li>
          <li>Si son <b>dos cosas distintas</b> que por casualidad coinciden en datos, es una <b>entidad</b>:
          <code>Cliente</code>, <code>Pedido</code>, <code>Factura</code> — cada una necesita un identificador propio (una PK).</li>
          <li>Los value objects, además, suelen ser <b>inmutables</b>: en vez de "modificar" una dirección, se crea una <b>nueva</b>.</li>
        </ol>
        <p><b>Pros de distinguirlos:</b> el value object se puede <b>compartir y copiar</b> sin miedo, porque no tiene
        estado propio que proteger <i>(simplicidad)</i> · evita bugs de "modifiqué uno y se modificaron todos los que apuntaban al mismo objeto".</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en el diagrama de clases, los value objects se marcan con el
        estereotipo <code>«value object»</code> o simplemente se dibujan <b>embebidos</b> dentro de su entidad. Es
        habitual que el enunciado tenga <code>Dirección</code>, <code>Dinero</code> o <code>RangoHorario</code> como
        candidatos.</p>
        <h1 class="sec">Sección 2 · Cualidades, atributos y code smells</h1>

        <h2>Cualidad de diseño vs. atributo de calidad</h2>
        <p><b>Qué es:</b> dos palabras parecidas para cosas distintas. La <b>cualidad de diseño</b> se mira en el
        <b>diagrama de clases</b> (cómo están hechas las clases). El <b>atributo de calidad</b> es un requerimiento
        <b>no funcional del sistema</b> (cómo se comporta funcionando).</p>
        <p><b>Ejemplo:</b> evaluar un auto antes y después de fabricarlo. <b>Cualidad de diseño</b> es revisar los
        planos: ¿las piezas están bien conectadas, sin cables cruzados de más? Eso se ve <b>en el plano</b>, antes de
        que el auto arranque. <b>Atributo de calidad</b> es manejarlo: ¿acelera rápido?, ¿consume poco?, ¿es seguro en
        un choque? Eso se mide <b>andando</b>, no en el papel.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Si la pregunta es sobre <b>clases, relaciones, dependencias</b>: es cualidad de diseño (acoplamiento, cohesión, extensibilidad).</li>
          <li>Si la pregunta es sobre <b>cómo se comporta el sistema corriendo</b>: es atributo de calidad (performance, disponibilidad, seguridad) — están normados por <b>ISO/IEC 25010</b>, la misma norma del 2º parcial.</li>
          <li>Un buen diseño (cualidades altas) <b>favorece</b> los atributos de calidad, pero no es lo mismo: un diagrama prolijo no te garantiza que el sistema ande rápido.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando piden "justificá con cualidades de diseño" (hablás de
        acoplamiento/cohesión) versus "justificá con atributos de calidad" (hablás de mantenibilidad/escalabilidad/
        seguridad) — son preguntas distintas, aunque se parezcan.</p>

        <h2>Acoplamiento y cohesión</h2>
        <p><b>Qué es:</b> el <b>acoplamiento</b> mide cuánto depende una clase de otra; la <b>cohesión</b> mide cuán
        relacionadas están las responsabilidades <b>dentro</b> de una misma clase. Se busca <b>acoplamiento bajo</b> y
        <b>cohesión alta</b>.</p>
        <p><b>Ejemplo:</b> una oficina con escritorios. <b>Acoplamiento alto</b> es que para mover tu escritorio haya
        que mover el de al lado porque están atornillados juntos — tocás uno y se mueve el otro. <b>Cohesión baja</b>
        es un cajón donde guardás útiles de oficina, comida y herramientas de jardín: todo mezclado, sin relación
        entre sí. Lo ideal: escritorios independientes (bajo acoplamiento) y cada cajón con cosas del mismo tipo
        (alta cohesión).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Preguntate: "si cambio la clase A, ¿tengo que tocar la clase B?" Si sí siempre, están <b>muy acopladas</b>.</li>
          <li>Para bajar el acoplamiento, hacé que A dependa de una <b>interfaz</b>, no de la clase concreta B (eso es DIP).</li>
          <li>Preguntate: "los métodos de esta clase, ¿usan los mismos atributos y persiguen el mismo objetivo?" Si varios métodos no tocan nada en común, la cohesión es <b>baja</b> (síntoma de God Class).</li>
          <li>Para subir la cohesión, separá la clase en varias, cada una con un solo propósito (eso es SRP).</li>
        </ol>
        <p class="mini"><b>La frase que más se usa y que está bien vista:</b> <i>"busqué bajo acoplamiento y alta
        cohesión"</i>. Funciona como cierre de casi cualquier justificación de patrón: "...lo cual favorece el bajo
        acoplamiento, ya que X sólo conoce la abstracción Y".</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> al cerrar la justificación de un patrón o de una decisión de
        diseño, como la cualidad que se gana.</p>

        <h2>Code smells frecuentes</h2>
        <p><b>Qué es:</b> una señal en el código que indica que algo <b>probablemente</b> está mal diseñado, aunque
        funcione. No es un error: es un síntoma que conviene revisar.</p>
        <p><b>Ejemplo:</b> la luz del motor prendida en el tablero del auto. El auto <b>anda</b>, pero esa luz te dice
        "revisá esto antes de que se convierta en un problema real". Un code smell es exactamente eso: el sistema
        funciona, pero hay una señal de alerta.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Smell</th><th>Qué es</th><th>Cómo se arregla</th><th>Principio que viola</th></tr></thead>
          <tbody>
            <tr><td><b>God Class</b></td><td>Una clase que hace demasiadas cosas</td><td>Extraer clases</td><td>SRP</td></tr>
            <tr><td><b>Long Method</b></td><td>Un método larguísimo</td><td>Extraer métodos</td><td>SRP</td></tr>
            <tr><td><b>Long Parameter List</b></td><td>Un método con muchos parámetros</td><td>Objeto parámetro, o Builder</td><td>—</td></tr>
            <tr><td><b>Duplicated Code</b></td><td>El mismo código repetido en varios lugares</td><td>Extraer método, clase padre, o Template Method</td><td>DRY</td></tr>
            <tr><td><b>Switch Statements</b></td><td>Cadenas de <code>if/else</code> o <code>switch</code> sobre un tipo</td><td>Polimorfismo: Strategy, State, Factory</td><td>OCP</td></tr>
            <tr><td><b>Feature Envy</b></td><td>Un método usa más datos de otra clase que de la propia</td><td>Mover el método a la clase que "envidia"</td><td>—</td></tr>
            <tr><td><b>Data Class</b></td><td>Clase con sólo atributos y getters/setters, sin comportamiento propio</td><td>Mover comportamiento hacia ella</td><td>—</td></tr>
            <tr><td><b>Shotgun Surgery</b></td><td>Un cambio chico obliga a tocar muchas clases</td><td>Reagrupar responsabilidades</td><td>SRP</td></tr>
            <tr><td><b>Primitive Obsession</b></td><td>Usar <code>String</code> o <code>int</code> para todo, en vez de tipos propios</td><td>Crear value objects</td><td>—</td></tr>
            <tr><td><b>Refused Bequest</b></td><td>Una subclase no usa lo que heredó, o lo rompe</td><td>Revisar la herencia, quizás va composición</td><td>LSP</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Cómo se conecta con SOLID, que es lo que se corrige:</b> no alcanza con decir "hay un God
        Class". La frase completa es <b>"hay un God Class, que viola SRP, y lo resuelvo extrayendo clases"</b>. Ese
        encadenamiento <b>smell → principio → solución</b> es lo que busca el corrector.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando te dan código y preguntan qué está mal, o cuando justificás
        <i>por qué</i> hace falta un patrón — casi siempre la razón es "evita el smell X".</p>

        <h1 class="sec">Sección 3 · Principios SOLID</h1>
        <p class="mini"><b>Por qué importan:</b> son la base teórica de <b>todos</b> los patrones de diseño. Casi
        cualquier patrón que vas a ver en la próxima sección existe para cumplir OCP o DIP. Entender SOLID primero
        hace que los patrones dejen de ser "11 cosas para memorizar" y pasen a ser "distintas formas de aplicar las
        mismas dos o tres ideas".</p>

        <h2>S — Single Responsibility (SRP)</h2>
        <p><b>Qué es:</b> una clase debe tener <b>una sola razón para cambiar</b>.</p>
        <p><b>Ejemplo:</b> un panadero que se dedica a hacer pan. Si además atendiera la caja, limpiara el local y
        llevara la contabilidad, cada cambio en cualquiera de esas áreas —una ley impositiva nueva, un protocolo de
        limpieza distinto— lo obligaría a aprender algo ajeno a su oficio. Mejor: un panadero, un cajero, un
        encargado de limpieza, un contador. Cada uno cambia por sus propios motivos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Describís la clase en una frase. Si la descripción necesita un <b>"y"</b> ("guarda en la base <b>y</b> genera el PDF <b>y</b> manda el mail"), tiene más de una responsabilidad.</li>
          <li>Identificás <b>cada motivo distinto</b> de cambio: el formato del reporte, la fuente de los datos, el medio de envío.</li>
          <li>Separás una clase por motivo: <code>VentaRepository</code> (datos), <code>ReporteBuilder</code> (formato), <code>Notificador</code> (envío).</li>
          <li>La clase original queda como <b>coordinadora</b>, que usa a las otras tres sin hacer el trabajo de ninguna.</li>
        </ol>
        <p class="mini"><b>Ojo con el malentendido más común:</b> SRP <b>no</b> significa "una clase, un método".
        Significa <b>una clase, un motivo de cambio</b> — un solo actor o área del negocio que pueda pedir que
        cambie. Nombres genéricos como <code>Manager</code>, <code>Helper</code> o <code>Processor</code> suelen ser
        la señal de que se violó.</p>
        <p><b>Pros:</b> cada clase se entiende y se testea sola <i>(mantenibilidad)</i> · un cambio no arrastra a
        clases que no tienen nada que ver <i>(bajo acoplamiento)</i>.</p>
        <p><b>Contras:</b> más clases chicas para seguir el mismo flujo → se mitiga con nombres claros y buena
        cohesión dentro de cada una.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando ves (o evitás) un God Class, o cuando justificás por qué
        separaste algo en varias clases.</p>

        <h2>O — Open/Closed (OCP)</h2>
        <p><b>Qué es:</b> las clases deben estar <b>abiertas a extensión</b> y <b>cerradas a modificación</b>: agregar
        comportamiento nuevo sin editar el código que ya funciona.</p>
        <p><b>Ejemplo:</b> un enchufe de pared. Podés conectar una lámpara, un cargador, una aspiradora —cosas nuevas,
        sin abrir la pared ni tocar el cableado. El enchufe está <b>cerrado a modificación</b> (nadie toca la
        instalación) y <b>abierto a extensión</b> (conectás lo que quieras, siempre que respete la ficha).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una <b>interfaz</b> para el comportamiento que puede variar: <code>ReglaDeDescuento</code>.</li>
          <li>Cada variante implementa esa interfaz como una clase <b>nueva</b>, sin tocar las anteriores.</li>
          <li>El código que las usa depende <b>sólo de la interfaz</b>, nunca enumera los casos con un <code>if</code>.</li>
          <li>Agregar una regla de descuento más adelante es <b>agregar una clase</b>, no editar las que ya funcionan y ya están probadas.</li>
        </ol>
        <p><b>Pros:</b> el código viejo <b>no se vuelve a probar</b> cuando agregás un caso <i>(confiabilidad)</i> ·
        permite crecer sin reescribir <i>(extensibilidad)</i>.</p>
        <p><b>Contras:</b> hay que <b>anticipar</b> dónde va a variar el sistema, y adivinar mal agrega
        complejidad innecesaria → se mitiga aplicándolo donde el enunciado <b>ya avisa</b> que algo va a crecer.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> la frase que lo dispara es <b>"a futuro pueden agregarse más..."</b>
        — casi siempre pide Strategy, State, Command o Factory Method, que son formas concretas de cumplir OCP.</p>

        <h2>L — Liskov Substitution (LSP)</h2>
        <p><b>Qué es:</b> si una clase B hereda de A, en <b>cualquier lugar</b> donde se use A tiene que poder usarse
        B <b>sin que nada se rompa</b> y sin que quien lo usa note la diferencia.</p>
        <p><b>Ejemplo:</b> un control remoto universal que funciona con "TVs" en general. Cualquier TV que compres
        debería funcionar con él. Si comprás una que exige un ritual raro para prenderse —mantener apretado 5
        segundos tapando un sensor—, esa TV <b>violó la sustitución</b>: no se comporta como el contrato "TV"
        prometía, aunque técnicamente sea una TV.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Mirás los métodos que la clase padre promete (su contrato): qué recibe, qué devuelve, qué garantiza.</li>
          <li>Cada subclase tiene que <b>cumplir ese mismo contrato</b>, nunca exigir más ni prometer menos.</li>
          <li>Señal de violación: una subclase que lanza <code>UnsupportedOperationException</code> en un método heredado, porque "a ella no le aplica".</li>
          <li>Si eso pasa, la relación <b>no era herencia real</b>: hay que rediseñar la jerarquía o usar composición.</li>
        </ol>
        <p><b>Pros:</b> el código que usa la clase padre <b>funciona sin cambios</b> con cualquier subclase nueva
        <i>(confiabilidad)</i> · habilita el polimorfismo de verdad, sin sorpresas.</p>
        <p><b>Contras:</b> detectar la violación a veces exige pensar casos borde que no son obvios a simple vista →
        se mitiga revisando que cada método heredado tenga sentido para <b>todas</b> las subclases.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando una jerarquía de herencia "no cierra" — una subclase que
        hereda algo que no puede cumplir es la pista.</p>

        <h2>I — Interface Segregation (ISP)</h2>
        <p><b>Qué es:</b> ningún cliente debería depender de métodos que <b>no usa</b>. Mejor <b>muchas interfaces
        chicas y específicas</b> que una gigante con de todo.</p>
        <p><b>Ejemplo:</b> un celular que también es cafetera, aspiradora y despertador, todo en un aparato. Terminás
        pagando y cargando funciones que no vas a usar, y si se rompe el mecanismo de la cafetera, <b>te quedás sin
        teléfono</b> también. Mejor el celular por un lado y la cafetera por el otro.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Mirás una interfaz grande y te preguntás: "¿todas las clases que la implementan usan <b>todos</b> sus métodos?"</li>
          <li>Si alguna implementa métodos <b>vacíos</b> o que lanzan excepción porque "no le aplican", la interfaz es demasiado grande.</li>
          <li>La partís en interfaces más chicas, agrupadas por quién las necesita de verdad: <code>Imprimible</code>, <code>Escaneable</code>, en vez de una <code>Multifuncion</code> única.</li>
          <li>Cada clase implementa <b>sólo</b> las interfaces que le corresponden.</li>
        </ol>
        <p><b>Pros:</b> un cambio en una interfaz chica <b>no afecta</b> a clases que no la usan <i>(bajo
        acoplamiento)</i> · el contrato de cada clase queda más claro.</p>
        <p><b>Contras:</b> más interfaces para mantener → se acepta porque el costo es bajo comparado con el acoplamiento que evita.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando ves métodos con cuerpo vacío o que tiran excepción "no
        soportado" al implementar una interfaz grande.</p>

        <h2>D — Dependency Inversion (DIP)</h2>
        <p><b>Qué es:</b> los módulos de alto nivel (las reglas de negocio) <b>no deben depender</b> de los de bajo
        nivel (detalles técnicos); los dos deben depender de <b>abstracciones</b>.</p>
        <p><b>Ejemplo:</b> tu control remoto no depende de una marca de TV específica: depende de un <b>estándar de
        control remoto</b>. Podés cambiar de TV sin cambiar el control, siempre que las dos respeten el estándar. La
        abstracción (el estándar) está en el medio, y ninguna de las dos partes conoce los detalles internos de la
        otra.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El dominio (reglas de negocio) define una <b>interfaz</b> con lo que necesita: <code>RepositorioDePedidos</code>.</li>
          <li>El detalle técnico (la base de datos concreta, un servicio externo) <b>implementa</b> esa interfaz.</li>
          <li>El dominio depende sólo de la interfaz — <b>nunca</b> hace <code>new MySqlRepositorio()</code> directo.</li>
          <li>La instancia concreta se le <b>inyecta</b> desde afuera (inyección de dependencias), así que se puede cambiar de motor de base sin tocar el dominio.</li>
        </ol>
        <p><b>Pros:</b> cambiás la base de datos, el proveedor de mail o el de pagos <b>sin tocar</b> la lógica de
        negocio <i>(modificabilidad)</i> · podés testear el dominio con un <i>mock</i> en vez de una base real
        <i>(testabilidad)</i>.</p>
        <p><b>Contras:</b> agrega una interfaz y una inyección donde antes había un <code>new</code> directo, más
        código para algo simple → se acepta porque el beneficio aparece apenas hay que cambiar el detalle técnico una
        sola vez.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado dice <b>"no puede ser modificado"</b> o
        <b>"es de un tercero"</b> sobre un sistema externo — es el principio detrás de Adapter.</p>

        <h1 class="sec">Sección 4 · Patrones creacionales</h1>
        <p class="mini"><b>Qué resuelven en común:</b> cómo se crean los objetos, para que el <b>cómo</b> no quede
        desparramado por todo el código ni atado a una clase concreta.</p>

        <h2>Builder</h2>
        <p><b>Qué es:</b> separar la construcción de un objeto complejo de su representación final, armándolo
        <b>paso a paso</b> y con distintas combinaciones.</p>
        <p><b>Ejemplo:</b> armar una hamburguesa en un local de comida rápida. Vas eligiendo paso a paso: el pan, la
        carne, el queso, los agregados, la salsa. Al final decís "listo" y te la arman. No tenés que pasar los doce
        ingredientes de una en un pedido gigante (¿el cuarto era con o sin cebolla?), y podés omitir tranquilamente
        los que no querés.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Una clase <code>Builder</code> tiene un método por cada parte opcional: <code>conQueso()</code>, <code>sinCebolla()</code>, cada uno devolviendo el propio builder (para encadenar llamadas).</li>
          <li>El cliente va llamando esos métodos en el orden que quiera, sólo los que necesita.</li>
          <li>Un método final <code>construir()</code> valida que lo mínimo indispensable esté presente y devuelve el objeto <b>ya armado e inmutable</b>.</li>
          <li>El objeto resultante no expone setters: una vez construido, no se puede dejar a medio armar.</li>
        </ol>
        <p><b>Pros:</b> evita constructores con diez parámetros, muchos opcionales <i>(mantenibilidad)</i> · el objeto
        final queda siempre <b>válido y completo</b> <i>(confiabilidad)</i>.</p>
        <p><b>Contras:</b> agrega una clase entera para algo que un constructor simple podría resolver → se mitiga
        usándolo <b>sólo</b> cuando hay varios atributos opcionales con combinaciones reales, no siempre.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "objeto con <b>muchos atributos opcionales</b>", "se va
        <b>configurando paso a paso</b>", "el usuario elige qué incluir", "distintas combinaciones".</p>
        <p class="mini"><b>Ojo con la sobreingeniería:</b> si el objeto tiene 2 o 3 atributos, todos obligatorios, un
        constructor normal alcanza y se lee mejor. Builder para algo simple resta puntos.</p>

        <h2>Singleton</h2>
        <p><b>Qué es:</b> garantizar que una clase tenga <b>una única instancia</b> en todo el sistema, con un punto
        de acceso global a ella.</p>
        <p><b>Ejemplo:</b> el presidente de un país. Puede haber muchos ciudadanos, pero en un momento dado hay
        <b>un solo</b> presidente, y todos saben cómo llegar a él. No tiene sentido que cada oficina del gobierno
        tenga su propio presidente: es uno solo, compartido.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El constructor de la clase se marca <code>private</code>: nadie puede hacer <code>new</code> desde afuera.</li>
          <li>La clase guarda su <b>propia</b> instancia en un atributo estático.</li>
          <li>Expone un método estático <code>getInstance()</code> que crea la instancia <b>la primera vez</b> que se la pide, y devuelve siempre la misma a partir de ahí.</li>
          <li>Todo el sistema que necesite ese objeto llama a <code>getInstance()</code> en vez de crear uno nuevo.</li>
        </ol>
        <p><b>Pros:</b> garantiza que no haya <b>dos</b> configuraciones o conexiones compitiendo <i>(consistencia)</i>
        · ahorra memoria cuando el objeto es pesado y se usa en todos lados.</p>
        <p><b>Contras:</b> introduce <b>estado global</b> — cualquiera puede tocar la instancia desde cualquier lado,
        lo que complica testear y razonar sobre el sistema → se mitiga <b>inyectando</b> la instancia única en vez de
        que cada clase la pida directo, y usándolo sólo cuando de verdad tiene que haber una sola instancia.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>una única instancia</b>", "<b>compartida por todos</b>",
        "<b>punto de acceso global</b>", "configuración global", "un único pool de conexiones o logger".</p>
        <p class="mini"><b>Es el patrón más criticado del catálogo</b>, y con razón: antes de usarlo, pensá si de
        verdad hace falta una sola instancia o si estás usándolo sólo para tener "una variable accesible desde
        cualquier lado", que es un motivo malo.</p>

        <h2>Simple Factory y Factory Method</h2>
        <p><b>Qué es:</b> centralizar y encapsular la <b>creación</b> de objetos cuando hay varias variantes
        posibles, para que el resto del código no decida "a mano" qué clase concreta instanciar.</p>
        <p><b>Ejemplo:</b> una pizzería. Pedís "quiero una muzzarella" y te la traen hecha: no te importa qué horno
        usan, qué masa, en qué orden ponen los ingredientes. Ese "detrás de escena" es la fábrica: sabe cómo se hace
        cada tipo y te lo entrega listo. Y si la pizzería abre una sucursal, la misma consigna ("muzzarella") sigue
        funcionando igual, aunque el horno de esa sucursal sea distinto.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Simple Factory:</b> una clase con un método que recibe un <b>parámetro</b> ("muzzarella") y, con un <code>switch</code> adentro, decide qué clase concreta crear y la devuelve.</li>
          <li><b>Factory Method:</b> en cambio, cada <b>subclase</b> decide qué crear — no hay un parámetro ni un <code>switch</code>: la clase base define el algoritmo general y deja un método abstracto <code>crearProducto()</code> para que cada subclase lo complete.</li>
          <li>En los dos casos, el que pide el objeto programa contra la <b>interfaz</b> del producto, sin saber la clase concreta.</li>
          <li>Agregar una variante nueva es: en Simple Factory, sumar un caso al <code>switch</code>; en Factory Method, sumar una subclase — sin tocar las que ya funcionan.</li>
        </ol>
        <p><b>Pros:</b> la decisión de qué instanciar queda <b>en un solo lugar</b> <i>(mantenibilidad)</i> · el resto
        del sistema no conoce clases concretas, sólo la interfaz del producto <i>(bajo acoplamiento)</i>.</p>
        <p><b>Contras:</b> Simple Factory con un <code>switch</code> que crece viola OCP cada vez que se agrega un
        caso → se mitiga pasando a Factory Method cuando las variantes dejan de ser pocas y estables.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>según el tipo se crea</b>", "instanciar según [criterio]",
        "centralizar la creación". Factory Method específicamente: "<b>cada sucursal/país/marca</b> genera su propio
        producto, pero el algoritmo general es el mismo".</p>
        <p class="mini"><b>Ojo con la sobreingeniería:</b> si hay un solo tipo de objeto para crear,
        <code>new MiClase()</code> está perfecto. Una factory con un único <code>return new X()</code> no aporta nada.</p>

        <h1 class="sec">Sección 5 · Patrones estructurales</h1>
        <p class="mini"><b>Qué resuelven en común:</b> cómo se <b>componen</b> clases y objetos para formar
        estructuras más grandes, sin que el acoplamiento se dispare.</p>

        <h2>Adapter</h2>
        <p><b>Qué es:</b> hacer que dos interfaces <b>incompatibles</b> trabajen juntas, sin modificar el código de
        ninguna de las dos.</p>
        <p><b>Ejemplo:</b> un adaptador de enchufe de viaje. Tenés tu cargador con ficha argentina, y en Europa los
        enchufes son distintos. No tirás el cargador ni rompés la pared: usás un adaptador, que tiene una parte que
        entra "a lo europeo" y otra que recibe tu ficha argentina. Traduce entre dos formas incompatibles sin cambiar
        ninguna de las dos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Tu dominio define una <b>interfaz propia</b> con lo que necesita: <code>ProcesadorDePagos</code>.</li>
          <li>El sistema externo (un tercero, una librería legacy) tiene <b>su propia interfaz</b>, distinta e imposible de cambiar.</li>
          <li>Creás una clase <code>AdapterDeX</code> que <b>implementa tu interfaz</b> y, por dentro, <b>traduce</b> cada llamada al formato que el sistema externo entiende.</li>
          <li>Tu dominio depende únicamente de <code>ProcesadorDePagos</code>; si el día de mañana cambiás de proveedor, escribís <b>otro</b> adapter, sin tocar el dominio.</li>
        </ol>
        <p><b>Pros:</b> el dominio queda <b>protegido</b> de cambios en terceros <i>(bajo acoplamiento, cumple
        DIP)</i> · cambiar de proveedor externo es agregar un adapter, no reescribir el sistema
        <i>(modificabilidad)</i>.</p>
        <p><b>Contras:</b> agrega una capa de traducción que hay que mantener si el tercero cambia su API → se acepta
        porque es mejor que tener el formato ajeno esparcido por todo el dominio.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "integrarse con un servicio externo", "consumir una API de
        terceros", "<b>sistema legacy</b>", "<b>no puede ser modificado, no es de nuestra propiedad</b>" — esta
        última frase es casi un anuncio textual de Adapter.</p>
        <p class="mini"><b>Ojo con la sobreingeniería:</b> si sos dueño de las dos interfaces y podés modificar
        cualquiera, no metas un adapter: cambiá directamente la que corresponda.</p>

        <h2>Composite</h2>
        <p><b>Qué es:</b> tratar un objeto individual y una composición de esos objetos <b>exactamente igual</b>,
        porque ambos responden a la misma interfaz.</p>
        <p><b>Ejemplo:</b> una carpeta de tu computadora. Una carpeta puede contener archivos, o puede contener otras
        carpetas (que a su vez contienen archivos o más carpetas, sin límite de profundidad). Cuando calculás el
        tamaño total, no te importa si lo que estás mirando es un archivo o una carpeta: le pedís "dame tu tamaño" y
        cada uno sabe responder a su manera.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una interfaz común, por ejemplo <code>ElementoDeCatalogo</code>, con un método como <code>calcularPrecio()</code>.</li>
          <li>La <b>hoja</b> (un producto individual) implementa ese método devolviendo <b>su propio</b> precio.</li>
          <li>El <b>compuesto</b> (una categoría) implementa el mismo método <b>sumando</b> el resultado de preguntarle a <b>cada uno</b> de sus hijos — que a su vez pueden ser hojas u otros compuestos.</li>
          <li>El cliente llama <code>calcularPrecio()</code> sobre la raíz, sin saber ni importarle cuántos niveles de anidamiento hay abajo.</li>
        </ol>
        <p><b>Pros:</b> el cliente trata <b>uno</b> y <b>muchos</b> de manera uniforme, sin <code>if</code> para
        distinguir <i>(simplicidad)</i> · la jerarquía puede crecer en profundidad sin tocar el código que la recorre
        <i>(extensibilidad)</i>.</p>
        <p><b>Contras:</b> hacer que una operación tenga sentido tanto en hojas como en compuestos a veces fuerza
        métodos vacíos o con casos especiales → se mitiga diseñando la interfaz sólo con lo que de verdad aplica a
        ambos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>estructura jerárquica</b>", "árbol", "categorías y
        subcategorías", "menú con submenús", "grupos que contienen grupos", "organigrama".</p>
        <p class="mini"><b>Ojo con la sobreingeniería:</b> si no hay un árbol de verdad —un nodo que puede contener
        nodos del mismo tipo, con profundidad arbitraria— no es Composite. Una lista plana ("un pedido tiene ítems")
        es una asociación común, no este patrón.</p>

        <h2>Facade</h2>
        <p><b>Qué es:</b> proveer una interfaz <b>simple y única</b> para un subsistema complejo, con varias piezas
        internas.</p>
        <p><b>Ejemplo:</b> la recepción de un hotel. Como huésped, hablás con recepción para pedir cualquier cosa:
        cambiar de habitación, un taxi, servicio al cuarto, la cuenta. No vas directo a la cocina, ni al taller de
        mantenimiento, ni a la lavandería. La recepción es la fachada: por dentro coordina con todos esos servicios y
        conoce el orden correcto de hacer las cosas, pero vos sólo hablás con ella.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Identificás un subsistema con <b>varias clases</b> que hay que coordinar en un orden específico para lograr algo.</li>
          <li>Creás una clase <code>Facade</code> con un método de alto nivel: <code>registrarPedido(datos)</code>.</li>
          <li>Ese método, por dentro, llama a las clases internas en el <b>orden correcto</b>: valida stock, cobra, genera el envío, notifica.</li>
          <li>El cliente externo sólo conoce y llama al <code>Facade</code>; las clases internas <b>siguen existiendo</b> para quien de verdad necesite el detalle fino.</li>
        </ol>
        <p><b>Pros:</b> el cliente usa un caso de uso completo con <b>una sola llamada</b> <i>(usabilidad)</i> · baja
        el acoplamiento entre el cliente y las piezas internas del subsistema <i>(mantenibilidad)</i>.</p>
        <p><b>Contras:</b> si se le mete lógica de negocio propia, deja de ser una fachada y se convierte en otro God
        Class → se mitiga dejándolo <b>sólo</b> como coordinador, sin reglas propias.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>punto de entrada único</b>", "simplificar el uso de", "coordinar
        varios servicios", "gestiona el ciclo de vida de", "toma como entrada… y devuelve", "esconder la
        complejidad".</p>
        <p class="mini"><b>Ojo con la sobreingeniería:</b> si el subsistema no es realmente complejo —son dos clases
        sencillas que el cliente usa sin problema— agregar un facade es una capa que no compra nada.</p>

        <h1 class="sec">Sección 6 · Patrones de comportamiento</h1>
        <p class="mini"><b>Qué resuelven en común:</b> cómo se reparten responsabilidades y se comunican los objetos
        entre sí, sobre todo cuando hay <b>variantes de comportamiento</b> que pueden crecer.</p>

        <h2>Strategy</h2>
        <p><b>Qué es:</b> definir una familia de algoritmos, encapsular cada uno por separado y hacerlos
        <b>intercambiables</b>.</p>
        <p><b>Ejemplo:</b> elegir medio de transporte según la situación: si tenés apuro y plata, avión; si querés
        economizar, micro; si vas cerca, bici. Todos te llevan de A a B (misma finalidad), pero cada uno tiene su
        lógica interna completamente distinta: costo, tiempo, requisitos. Vos elegís la estrategia según el contexto,
        y podés cambiar de idea sin que cambie tu objetivo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una interfaz <code>Estrategia</code> con un método como <code>calcular()</code>.</li>
          <li>Cada forma alternativa de calcular es una clase que implementa esa interfaz.</li>
          <li>Una clase <code>Contexto</code> guarda <b>una referencia</b> a la estrategia actual (o una <b>colección</b>, si se aplican varias a la vez) y delega el cálculo en ella.</li>
          <li>Cambiar de estrategia es cambiar <b>qué objeto</b> está guardado en el contexto — nunca modificar el código del contexto.</li>
        </ol>
        <p><b>Pros:</b> agregar una regla nueva es sumar una clase, sin tocar las existentes <i>(cumple OCP)</i> ·
        cada regla se puede testear <b>aislada</b> <i>(testabilidad)</i>.</p>
        <p><b>Contras:</b> para sistemas con una sola forma de hacer algo, agrega una indirección sin beneficio → se
        acepta sólo cuando hay <b>variantes reales</b> o el enunciado avisa que van a crecer.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "distintas formas de calcular/procesar/validar", "algoritmos
        intercambiables", "reglas configurables", "pueden agregarse más", "se decide en tiempo de ejecución", "método
        de pago/envío". <b>Es el patrón que más aparece en los finales</b> — muchos "motores de reglas" son Strategy
        con una colección de reglas en vez de una sola.</p>

        <h2>Observer</h2>
        <p><b>Qué es:</b> una dependencia <b>uno a muchos</b>: cuando un objeto cambia de estado, <b>todos</b> los que
        dependen de él son notificados automáticamente.</p>
        <p><b>Ejemplo:</b> suscribirte a un canal de YouTube. Cuando el youtuber sube un video, YouTube te avisa — a
        vos y a todos los demás suscriptores — sin que tengas que estar chequeando manualmente cada diez minutos. Vos
        sos el <b>observer</b>; el canal es el <b>subject</b>. Lo importante: el youtuber no sabe quiénes somos ni
        cuántos somos, sólo dice "subí un video" y el mecanismo se encarga de avisar a todos.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El <code>Subject</code> mantiene una <b>lista</b> de observers suscriptos, con métodos para agregar y quitar.</li>
          <li>Los observers implementan una interfaz común, por ejemplo <code>actualizar(evento)</code>.</li>
          <li>Cuando el subject cambia de estado, <b>recorre su lista</b> y llama <code>actualizar()</code> en cada uno.</li>
          <li>El subject <b>no conoce</b> las clases concretas de sus observers, sólo la interfaz; sumar un suscriptor nuevo no toca al subject.</li>
        </ol>
        <p><b>Pros:</b> emisor y receptores quedan <b>desacoplados</b> <i>(bajo acoplamiento)</i> · se pueden agregar
        o quitar interesados en tiempo de ejecución <i>(flexibilidad)</i>.</p>
        <p><b>Contras:</b> si hay muchos observers encadenados, es difícil seguir "quién reacciona a qué" leyendo el
        código → se mitiga documentando bien qué eventos existen.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "notificar automáticamente", "varios componentes deben enterarse",
        "cuando cambia X se avisa a Y", "sistema de eventos", "podrían sumarse más acciones" — <b>siempre dentro del
        mismo proceso</b>. Si los interesados están en <b>otros servicios</b>, no es Observer: es pub/sub con un
        broker (sección 11).</p>

        <h2>State</h2>
        <p><b>Qué es:</b> permitir que un objeto <b>cambie su comportamiento</b> cuando cambia su estado interno — el
        objeto parece cambiar de clase, sin serlo.</p>
        <p><b>Ejemplo:</b> un semáforo. En verde deja pasar; en rojo no deja pasar; en amarillo la respuesta es
        "depende de qué tan cerca estés". Es el <b>mismo</b> objeto, pero su comportamiento cambia por completo según
        su estado. Y hay un orden: del verde se pasa al amarillo, del amarillo al rojo, del rojo al verde — nunca
        directo del verde al rojo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una interfaz <code>Estado</code> con los métodos que cambian de comportamiento, por ejemplo <code>manejar()</code>.</li>
          <li>Cada estado posible (<code>Pendiente</code>, <code>EnProceso</code>, <code>Finalizado</code>) es una clase que implementa esa interfaz <b>a su manera</b>.</li>
          <li>El objeto principal guarda una referencia a su estado actual y <b>delega</b> en él cada acción.</li>
          <li>Cada estado, al terminar su trabajo, <b>decide cuál es el siguiente estado</b> y se lo asigna al objeto — así las transiciones quedan encapsuladas, no en un <code>if</code> externo.</li>
        </ol>
        <p><b>Pros:</b> elimina los <code>if/else</code> gigantes que preguntan "¿en qué estado estoy?"
        <i>(mantenibilidad)</i> · agregar un estado nuevo es agregar una clase <i>(cumple OCP)</i>.</p>
        <p><b>Contras:</b> para ciclos de vida con dos o tres estados simples, puede ser más que lo que hace falta →
        se acepta cuando hay transiciones con reglas reales que cumplir.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "<b>ciclo de vida</b>", "el sistema pasa por estados", "estado
        inicial/estados finales", "según el estado se puede/no se puede...", "una vez X no se puede operar",
        "trazabilidad de la evolución".</p>
        <p class="mini"><b>La confusión más común, resuelta:</b> Strategy vs. State — preguntate <b>quién decide el
        cambio</b>. Si lo elige el cliente desde afuera, es Strategy. Si el objeto avanza <b>solo</b>, por su propio
        ciclo de vida, es State.</p>

        <h2>Template Method</h2>
        <p><b>Qué es:</b> definir el <b>esqueleto</b> de un algoritmo en una clase abstracta, dejando que algunos
        pasos concretos los completen las subclases.</p>
        <p><b>Ejemplo:</b> la receta base de una torta. Todas siguen los mismos pasos, en el mismo orden: mezclar los
        ingredientes, hornear, desmoldar, decorar. Lo que cambia es <b>cómo</b> se hace cada paso: la de chocolate
        lleva cacao en la mezcla y ganache en la decoración; la de vainilla, esencia y dulce de leche. Pero el orden
        <b>nunca</b> cambia.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Una clase abstracta define un método <b>final</b> (no se puede sobreescribir) que llama, en orden, a varios pasos: <code>mezclar()</code>, <code>hornear()</code>, <code>decorar()</code>.</li>
          <li>Algunos de esos pasos ya tienen implementación <b>compartida</b> (<code>hornear()</code> es igual para todas).</li>
          <li>Otros son <b>abstractos</b>: cada subclase concreta (<code>TortaDeChocolate</code>, <code>TortaDeVainilla</code>) tiene que completarlos a su manera.</li>
          <li>El cliente llama al método del esqueleto una sola vez; el orden de los pasos <b>no se puede alterar</b> desde afuera.</li>
        </ol>
        <p><b>Pros:</b> evita duplicar el esqueleto del algoritmo en cada variante <i>(DRY)</i> · garantiza que el
        orden de los pasos <b>no se rompa</b> por error <i>(confiabilidad)</i>.</p>
        <p><b>Contras:</b> si las variantes no comparten de verdad el esqueleto, fuerza una clase base con métodos
        abstractos que no significan nada → se mitiga usándolo sólo cuando el orden de pasos es genuinamente común.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "todos siguen el mismo proceso con variantes", "algoritmo con
        pasos comunes", "el esqueleto se mantiene", "sólo cambia cómo se [paso]", "subtipos con lógica
        específica".</p>
        <p class="mini"><b>La confusión más común, resuelta:</b> Strategy vs. Template Method — ¿varía <b>todo</b> el
        algoritmo de punta a punta, o sólo <b>algunos pasos</b> dentro de un esqueleto fijo? Todo distinto →
        Strategy. Algunos pasos → Template Method.</p>

        <h2>Command</h2>
        <p><b>Qué es:</b> encapsular una petición como un <b>objeto</b>, para poder parametrizar acciones,
        encolarlas, guardarlas y deshacerlas.</p>
        <p><b>Ejemplo:</b> un pedido en un restaurante. Le decís al mozo "milanesa con puré". El mozo escribe la
        orden en una comanda. Ese papel es el command: tiene toda la información del pedido, y como es un objeto
        físico se puede pasar a la cocina, ponerlo en una cola con otros pedidos, cancelarlo o guardarlo para armar el
        ticket final.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Definís una interfaz <code>Comando</code> con un método <code>ejecutar()</code> (y, si hace falta deshacer, <code>deshacer()</code>).</li>
          <li>Cada acción concreta (<code>AbrirLocker</code>, <code>CancelarPedido</code>) es una clase que implementa esa interfaz, guardando <b>todos los datos</b> que necesita para ejecutarse.</li>
          <li>El <code>Invoker</code> (quien dispara la acción) sólo conoce la interfaz <code>Comando</code>: no sabe ni le importa qué hace cada uno por dentro.</li>
          <li>Los comandos se pueden <b>guardar en una lista</b>, encolar, loguear o revertir, porque son objetos como cualquier otro.</li>
        </ol>
        <p><b>Pros:</b> desacopla a quien <b>dispara</b> la acción de quien la <b>ejecuta</b> <i>(bajo acoplamiento)</i>
        · habilita encolar, deshacer y loguear acciones <b>gratis</b>, por ser objetos <i>(extensibilidad)</i>.</p>
        <p><b>Contras:</b> una clase por cada acción posible puede ser muchas clases chicas → se acepta porque cada
        una es simple y se testea aislada.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "configurar acciones", "el mensaje/la URI/el body configurable",
        "deshacer/undo", "encolar acciones", "programar tareas", "log de operaciones", "el usuario define qué se
        ejecuta", "macros".</p>

        <h1 class="sec">Sección 7 · Elegir y justificar un patrón</h1>

        <h2>Cómo justificar un patrón</h2>
        <p><b>Qué es:</b> la misma lógica que la justificación del DER del segundo parcial — no alcanza con nombrar el
        patrón: hay que decir <b>qué problema evita</b>.</p>
        <p><b>Ejemplo:</b> un médico que te receta una pastilla. No te dice sólo "tomate esto": te dice <b>para
        qué</b> ("para bajar la fiebre") y <b>qué pasaría si no la tomás</b> ("la fiebre sigue subiendo"). Nombrar el
        patrón sin la razón es como darte la pastilla sin la indicación: técnicamente hiciste algo, pero no demostraste
        que sabías por qué.</p>
        <p><b>La fórmula, con los cuatro elementos que busca el corrector:</b></p>
        <div class="callout key">
          <p>"<b>Usé [Patrón]</b> porque <b>[frase del enunciado]</b>, lo cual cumple <b>[principio SOLID]</b> y
          favorece <b>[cualidad o atributo]</b>."</p>
        </div>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Nombrá el patrón.</li>
          <li><b>Citá la frase</b> del enunciado que lo dispara — sin esto, parece que elegiste el patrón porque sí.</li>
          <li>Nombrá el <b>principio SOLID</b> que cumple (casi siempre OCP o DIP).</li>
          <li>Cerrá con la <b>cualidad de diseño</b> que gana: bajo acoplamiento, alta cohesión, extensibilidad.</li>
        </ol>
        <p class="mini"><b>Ejemplo completo, de Strategy:</b> <i>"Usé Strategy porque el enunciado dice que a futuro
        pueden agregarse más formas de calcular el descuento. Encapsular cada regla en su propia clase cumple OCP —
        agregar una regla nueva es sumar una clase, no modificar las existentes— y favorece el bajo
        acoplamiento, ya que el motor sólo conoce la interfaz ReglaDeDescuento."</i></p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en <b>cada</b> patrón que uses en el diagrama de dominio. Un
        patrón sin esta justificación vale casi lo mismo que no ponerlo.</p>

        <h2>Confusiones típicas entre patrones</h2>
        <p><b>Qué es:</b> las parejas de patrones que más se confunden, y la pregunta exacta que las desempata.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Duda</th><th>Cómo desempatar</th></tr></thead>
          <tbody>
            <tr><td>Strategy vs. State</td><td>¿Quién decide el cambio? Lo elige el cliente → <b>Strategy</b>. El objeto avanza solo, por su ciclo de vida → <b>State</b>.</td></tr>
            <tr><td>Strategy vs. Template Method</td><td>¿Varía todo el algoritmo o sólo algunos pasos? Todo → <b>Strategy</b>. Sólo pasos, dentro de un esqueleto fijo → <b>Template Method</b>.</td></tr>
            <tr><td>Adapter vs. Facade</td><td>¿Traduce una interfaz existente que no podés tocar, o crea una interfaz nueva más simple? Traduce → <b>Adapter</b>. Simplifica → <b>Facade</b>.</td></tr>
            <tr><td>Command vs. Strategy</td><td>¿El usuario configura, guarda, encola o deshace la acción? Sí → <b>Command</b>. Sólo varía el cálculo → <b>Strategy</b>.</td></tr>
            <tr><td>Observer vs. broker/pub-sub</td><td>¿Los interesados están en el mismo proceso? Sí → <b>Observer</b>. En otros servicios → <b>broker (pub/sub)</b>, sección 11.</td></tr>
            <tr><td>Simple Factory vs. Factory Method</td><td>¿La decisión viene de un parámetro, o de quién crea? Parámetro → <b>Simple Factory</b>. Decide la subclase → <b>Factory Method</b>.</td></tr>
            <tr><td>Composite vs. composición común</td><td>¿El contenedor puede ser hijo de otro contenedor del mismo tipo? Sí, con profundidad arbitraria → <b>Composite</b>. No → asociación/composición común.</td></tr>
            <tr><td>Builder vs. Factory</td><td>¿Se arma paso a paso con opciones, o se elige entre tipos ya definidos? Opciones → <b>Builder</b>. Tipos/variantes → <b>Factory</b>.</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Antes de escribir un patrón, preguntate:</b> "¿puedo señalar la frase exacta del enunciado
        que lo justifica?" Si no podés, probablemente sea sobreingeniería y <b>reste</b> puntos en vez de sumar.</p>

        <h1 class="sec">Sección 8 · Cliente-servidor y la web</h1>

        <h2>Cliente y servidor</h2>
        <p><b>Qué es:</b> dividir un sistema en dos roles: alguien que <b>pide</b> (cliente) y alguien que
        <b>responde</b> (servidor), comunicados con un protocolo conocido.</p>
        <p><b>Ejemplo:</b> un restaurante. Vos (cliente) le pedís al mozo (servidor). El mozo trae la comida. Vos no
        cocinás, no lavás los platos, no sabés cómo se prepara. El mozo tampoco te sigue a tu casa a ver si comiste:
        cada pedido es independiente. Cada uno tiene su rol claro y se comunican con un <b>protocolo</b> conocido (el
        idioma del pedido).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El <b>cliente</b> inicia la petición: tu navegador, una app, otro servicio.</li>
          <li>El <b>servidor</b> espera peticiones, las procesa y responde. No inicia nada por su cuenta.</li>
          <li>La comunicación sigue un <b>protocolo</b> acordado — típicamente HTTP — que define el formato del pedido y de la respuesta.</li>
          <li>Lo habitual es que el servidor sea <b>stateless</b>: no recuerda la petición anterior, cada una se basta a sí misma (y por eso se puede escalar horizontalmente sin problema).</li>
        </ol>
        <p><b>Pros:</b> el cliente puede ser liviano, no necesita la lógica ni los datos <i>(portabilidad)</i> · un
        cambio en el servidor <b>llega a todos</b> los clientes sin que hagan nada <i>(mantenibilidad)</i>.</p>
        <p><b>Contras:</b> depende de la red: sin conexión, no hay servicio → se mitiga con caché local o modo
        offline.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> es la base de prácticamente todo el temario de arquitectura. Se
        nombra explícito cuando justificás por qué el servidor no guarda sesión (stateless) o por qué se puede
        escalar horizontalmente.</p>

        <h2>Anatomía de un request HTTP</h2>
        <p><b>Qué es:</b> las partes que tiene todo pedido HTTP, y la misma estructura espejada en la respuesta.</p>
        <p><b>Ejemplo:</b> un sobre de correo. Tiene un <b>destinatario</b> (la URL), un <b>tipo de trámite</b> escrito
        afuera (el verbo: "enviar", "pedir devolución"), <b>datos del remitente</b> en una esquina (headers) y,
        adentro, la <b>carta</b> en sí (el body) — que en un simple "dame esto" (GET) puede no hacer falta.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Una <b>línea de pedido</b>: verbo + ruta + versión del protocolo. Ej: <code>GET /turnos/99213 HTTP/1.1</code>.</li>
          <li><b>Headers</b>: metadatos como el tipo de contenido, la autenticación, el idioma preferido.</li>
          <li>Un <b>body</b> opcional, con los datos a enviar (en POST/PUT/PATCH, casi siempre en JSON).</li>
          <li>El servidor responde con un <b>código de estado</b>, sus propios headers y, si corresponde, un body con el resultado.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> al diseñar un endpoint, indicando explícitamente verbo, ruta,
        headers relevantes (<code>Authorization</code>, <code>Content-Type</code>) y la forma del body.</p>

        <h2>Verbos e idempotencia</h2>
        <p><b>Qué es:</b> cada verbo HTTP tiene un significado fijo; la <b>idempotencia</b> es que repetir la misma
        operación <b>varias veces</b> tenga el mismo efecto que hacerla <b>una sola</b>.</p>
        <p><b>Ejemplo:</b> apretar el botón de un ascensor que ya está llamado. Apretarlo una vez o cinco veces
        <b>no cambia nada</b>: el ascensor igual viene una sola vez (idempotente). En cambio, pedir "una pizza más"
        cada vez que lo decís <b>suma una pizza</b> — no es idempotente, repetirlo cambia el resultado.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Verbo</th><th>Qué significa</th><th>¿Idempotente?</th><th>Éxito típico</th></tr></thead>
          <tbody>
            <tr><td><b>GET</b></td><td>Leer un recurso, no modifica nada</td><td>✅ Sí</td><td><code>200 OK</code></td></tr>
            <tr><td><b>POST</b></td><td>Crear un recurso nuevo (o disparar una acción)</td><td>❌ <b>No</b></td><td><code>201 Created</code></td></tr>
            <tr><td><b>PUT</b></td><td>Reemplazar un recurso <b>completo</b></td><td>✅ Sí</td><td><code>200</code> / <code>204</code></td></tr>
            <tr><td><b>PATCH</b></td><td>Actualizar <b>parcialmente</b></td><td>Depende</td><td><code>200</code> / <code>204</code></td></tr>
            <tr><td><b>DELETE</b></td><td>Eliminar un recurso</td><td>✅ Sí</td><td><code>204 No Content</code></td></tr>
          </tbody>
        </table></div>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Las redes <b>fallan</b>: mandás un request, no llega la respuesta, y no sabés si el servidor lo procesó.</li>
          <li>Si la operación es <b>idempotente</b>, podés reintentar <b>sin miedo</b>: el resultado final es el mismo.</li>
          <li>Si no lo es (como POST), reintentar puede <b>duplicar</b> un cobro o crear dos reservas.</li>
          <li>La solución para un POST que necesita ser seguro ante reintentos: una <b>clave de idempotencia</b> en un header (<code>Idempotency-Key</code>), que el servidor recuerda para no repetir la operación si la ve de nuevo.</li>
        </ol>
        <p class="mini"><b>Es exactamente el mismo problema de las colas de mensajes:</b> los brokers entregan
        <i>at-least-once</i>, así que tu consumidor <b>tiene que</b> ser idempotente. Es un concepto que atraviesa
        todo el temario.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado dice "si falla, se reintenta" o "la red puede
        fallar" — la idempotencia es parte obligatoria de la respuesta.</p>

        <h2>Códigos de estado</h2>
        <p><b>Qué es:</b> un número de tres cifras que el servidor manda junto con la respuesta, para decir
        <b>de un vistazo</b> cómo salió.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Código</th><th>Significa</th></tr></thead>
          <tbody>
            <tr><td><b>200 OK</b></td><td>Salió bien</td></tr>
            <tr><td><b>201 Created</b></td><td>Se creó un recurso nuevo (típico de POST)</td></tr>
            <tr><td><b>204 No Content</b></td><td>Salió bien, no hay nada que devolver (típico de DELETE)</td></tr>
            <tr><td><b>400 Bad Request</b></td><td>El pedido está mal formado</td></tr>
            <tr><td><b>401 Unauthorized</b></td><td>No sé quién sos (falla la <b>autenticación</b>)</td></tr>
            <tr><td><b>403 Forbidden</b></td><td>Sé quién sos y no podés (falla la <b>autorización</b>)</td></tr>
            <tr><td><b>404 Not Found</b></td><td>El recurso no existe</td></tr>
            <tr><td><b>409 Conflict</b></td><td>Choca con el estado actual del recurso</td></tr>
            <tr><td><b>500 Internal Server Error</b></td><td>Se rompió algo del lado del servidor</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> <b>401 vs. 403</b> es de las preguntas más frecuentes de teoría —
        401 es "no sé quién sos", 403 es "sé quién sos y no podés".</p>

        <h2>API REST</h2>
        <p><b>Qué es:</b> un <b>estilo arquitectónico</b> (no un protocolo) para diseñar APIs sobre HTTP, donde todo
        se modela como <b>recursos</b> identificados por una URL.</p>
        <p><b>Ejemplo:</b> el menú de un restaurante organizado por <b>platos</b> (sustantivos: "milanesa",
        "ensalada"), no por <b>acciones</b> ("cocinarMilanesa", "traerEnsalada"). Vos pedís el <b>sustantivo</b>, y la
        acción ("traeme uno", "cambiame este", "sacá este de la mesa") la indicás de otra forma — con el tono, el
        gesto. En REST, esa "otra forma" es el <b>verbo HTTP</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Todo es un <b>recurso</b>, identificado por una URL: <code>/turnos/99213</code>.</li>
          <li>Los <b>verbos HTTP dan la acción</b>: no inventás verbos propios, usás GET/POST/PUT/PATCH/DELETE.</li>
          <li>El recurso se transfiere en una <b>representación</b>, típicamente JSON.</li>
          <li>Es <b>stateless</b>: cada pedido se basta a sí mismo, el servidor no guarda sesión del cliente.</li>
        </ol>
        <p class="mini"><b>La regla que más se equivoca: las URLs son sustantivos, en plural.</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>❌ Mal</th><th>✅ Bien</th></tr></thead>
          <tbody>
            <tr><td><code>POST /crearUsuario</code></td><td><code>POST /usuarios</code></td></tr>
            <tr><td><code>GET /obtenerTurnosDelPaciente?id=42</code></td><td><code>GET /pacientes/42/turnos</code></td></tr>
            <tr><td><code>POST /usuarios/42/borrar</code></td><td><code>DELETE /usuarios/42</code></td></tr>
            <tr><td><code>GET /turnos/cancelar/99213</code></td><td><code>POST /turnos/99213/cancelacion</code></td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>¿Y las acciones que no son CRUD</b> (cancelar, aprobar)? Dos caminos aceptados: un
        <b>sub-recurso</b> (<code>POST /turnos/99213/cancelacion</code>) o un <b>cambio de estado</b>
        (<code>PATCH /turnos/99213 {"estado":"CANCELADO"}</code>). Las dos son defendibles; lo que no se acepta es
        <code>POST /cancelarTurno</code>.</p>
        <p><b>Pros:</b> interfaz <b>uniforme</b>: todas las APIs REST se usan igual, por eso se aprenden rápido
        <i>(usabilidad para el desarrollador)</i> · al ser stateless, cualquier instancia puede atender cualquier
        pedido <i>(escalabilidad)</i>.</p>
        <p><b>Contras:</b> para pantallas que necesitan datos de varios recursos, a veces exige <b>varias
        llamadas</b> → se mitiga con un BFF o, en otros contextos, con GraphQL.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en cada diseño de endpoint. Revisá siempre: sustantivo en plural,
        verbo correcto, código de estado correcto.</p>

        <h1 class="sec">Sección 9 · Cómo se arma el backend</h1>

        <h2>Arquitectura en capas</h2>
        <p><b>Qué es:</b> dividir el backend en capas con una responsabilidad cada una, donde cada capa <b>conoce
        sólo a la de abajo</b>.</p>
        <p><b>Ejemplo:</b> una empresa con mostrador, gerencia, especialistas y archivo. El <b>mostrador</b>
        (presentación) atiende al público y traduce el pedido. La <b>gerencia</b> (aplicación) decide el orden de los
        pasos para resolverlo. Los <b>especialistas</b> (dominio) conocen las reglas del oficio. El <b>archivo</b>
        (infraestructura) guarda y busca papeles. El público nunca habla directo con el archivo: siempre pasa por el
        mostrador.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Presentación (Controller):</b> recibe el HTTP, valida el formato del pedido y arma la respuesta.</li>
          <li><b>Aplicación (Service):</b> orquesta el caso de uso — llama al dominio y al repositorio <b>en el orden correcto</b>.</li>
          <li><b>Dominio (Modelo):</b> las reglas de negocio y las entidades. El corazón del sistema.</li>
          <li><b>Infraestructura (Repository):</b> persistencia e integraciones externas.</li>
        </ol>
        <p class="mini"><b>Dos reglas que se corrigen explícito:</b> (1) <b>Regla de dependencia</b> — las capas de
        arriba conocen a las de abajo, <b>nunca al revés</b>. El dominio no conoce al controller ni al repositorio:
        depende de una <b>interfaz</b> que el repositorio implementa (eso es DIP). (2) <b>Verticalidad</b> — controller
        → service → repository. El controller <b>no</b> llama directo al repositorio salteándose el service.</p>
        <p><b>Pros:</b> cada capa se puede <b>cambiar sin tocar</b> las demás, mientras respete la interfaz
        <i>(mantenibilidad)</i> · el dominio se puede testear sin base de datos real <i>(testabilidad)</i>.</p>
        <p><b>Contras:</b> para un cambio chico a veces hay que tocar las cuatro capas (agregar un campo) → se acepta
        como el costo de mantener el orden.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en el diagrama de componentes, y cada vez que justifiques "<b>no</b>
        puse lógica de negocio en el controller" o "<b>no</b> hice que el dominio dependa de JPA directamente".</p>

        <h2>Repository</h2>
        <p><b>Qué es:</b> un patrón que <b>abstrae el acceso a datos</b>: el dominio pide "dame el pedido 123"
        <b>sin saber</b> si viene de MySQL, Mongo, un archivo o memoria.</p>
        <p><b>Ejemplo:</b> pedirle un libro a un bibliotecario en vez de ir vos mismo al depósito. Al bibliotecario le
        decís "el libro tal" y él sabe <b>dónde</b> buscarlo — en la sala principal, en el depósito, o pedirlo prestado
        a otra biblioteca. Vos nunca necesitás saber esos detalles.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El <b>dominio define la interfaz</b>, en su propio vocabulario: <code>PedidoRepository</code> con <code>buscarPorId()</code>, <code>guardar()</code>.</li>
          <li>La <b>implementación vive en infraestructura</b>: <code>PedidoRepositoryJPA</code> habla con MySQL.</li>
          <li>Para los tests, se puede inyectar una implementación <b>en memoria</b> (<code>PedidoRepositoryEnMemoria</code>), sin tocar el dominio ni levantar una base real.</li>
          <li>Cambiar de motor de base es escribir <b>otra</b> implementación de la misma interfaz.</li>
        </ol>
        <p><b>Pros:</b> el dominio queda <b>totalmente desacoplado</b> del motor de persistencia <i>(DIP)</i> ·
        habilita tests rápidos sin infraestructura real <i>(testabilidad)</i>.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cada vez que dibujes la capa de infraestructura, y en la
        justificación de por qué el dominio no conoce JPA/MySQL directamente.</p>

        <h2>Biblioteca vs. framework</h2>
        <p><b>Qué es:</b> dos formas de reutilizar código de terceros. En una <b>biblioteca</b>, <b>vos</b> llamás al
        código cuando lo necesitás. En un <b>framework</b>, <b>el framework te llama a vos</b> — es la <b>inversión
        de control</b>.</p>
        <p><b>Ejemplo:</b> una caja de herramientas versus un programa de televisión en vivo. Con la caja de
        herramientas (biblioteca), vos decidís cuándo usar el destornillador. Con un programa en vivo (framework), vos
        preparás tu bloque, pero es <b>el programa</b> el que decide cuándo te da el micrófono — "no nos llames,
        nosotros te llamamos" (el Principio de Hollywood).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Biblioteca</b> (ej: <code>Math.sqrt(9)</code>): tu código decide el flujo completo y usa la biblioteca como herramienta puntual.</li>
          <li><b>Framework</b> (ej: Spring): vos escribís las piezas (<code>@Controller</code>) y el framework las invoca en el momento que corresponde, cuando llega un request.</li>
          <li>Con un framework, buena parte del "esqueleto" de la aplicación (cómo arranca, cómo enruta) ya está resuelto por él.</li>
          <li>Tu trabajo es <b>completar los huecos</b> que el framework define, respetando sus convenciones.</li>
        </ol>
        <p><b>Pros del framework:</b> resuelve de entrada problemas comunes (ruteo, inyección de dependencias, validación) <i>(productividad)</i>.</p>
        <p><b>Contras:</b> atarse a las convenciones y versiones del framework <i>(acoplamiento a la tecnología)</i> →
        se mitiga aislando el dominio de los detalles del framework (otra vez, capas + DIP).</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> es un V/F recurrente: "framework = inversión de control, biblioteca
        = control directo".</p>

        <h2>SDK</h2>
        <p><b>Qué es:</b> un conjunto de <b>herramientas, bibliotecas, documentación y ejemplos</b> que un proveedor
        te da para integrarte cómodamente con su servicio.</p>
        <p><b>Ejemplo:</b> comprar un mueble con instrucciones, tornillos y la herramienta incluida, en vez de que te
        digan sólo las medidas y tengas que conseguir vos mismo los tornillos correctos. La <b>API</b> son las medidas
        y el plano (el contrato); el <b>SDK</b> es la caja con todo lo necesario para armarlo sin pensar en los
        detalles.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El proveedor expone una <b>API</b>: el contrato de qué pedir y cómo (por ejemplo, los endpoints REST de una pasarela de pagos).</li>
          <li>Además publica un <b>SDK</b> en varios lenguajes: una biblioteca que ya sabe armar esas llamadas, serializar, manejar errores y reintentos.</li>
          <li>Podés consumir la API <b>sin</b> SDK, armando las llamadas HTTP vos mismo con un cliente genérico.</li>
          <li>El SDK te <b>ahorra</b> ese trabajo repetitivo, a cambio de atarte a esa biblioteca específica.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado dice que se integra con un proveedor externo
        "a través de su SDK" — es la diferencia entre API (el contrato) y SDK (la herramienta para consumirlo).</p>

        <h1 class="sec">Sección 10 · Diagramas UML</h1>
        <p class="mini"><b>Por qué importan tanto:</b> el punto de dominio se corrige mirando <b>el diagrama</b>. Una
        idea correcta mal dibujada (una flecha de herencia donde iba una asociación) se corrige como un error de
        diseño, no como un error de dibujo.</p>

        <h2>Diagrama de clases</h2>
        <p><b>Qué es:</b> la vista <b>estática</b> del dominio: qué clases hay, sus atributos, y cómo se relacionan
        entre sí.</p>
        <p><b>Las seis relaciones, de más débil a más fuerte:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Relación</th><th>Notación</th><th>Significa</th><th>En Java</th></tr></thead>
          <tbody>
            <tr><td><b>Dependencia</b></td><td>flecha punteada abierta</td><td>"usa" (parámetro, variable local, retorno)</td><td>no lo guarda</td></tr>
            <tr><td><b>Asociación</b></td><td>línea, flecha si está dirigida</td><td>"conoce a"</td><td>atributo</td></tr>
            <tr><td><b>Agregación</b></td><td>línea con <b>rombo vacío</b></td><td>"tiene un/a", pero vive por su cuenta</td><td>atributo, ciclo de vida independiente</td></tr>
            <tr><td><b>Composición</b></td><td>línea con <b>rombo lleno</b></td><td>"compuesto por", no existe sin el todo</td><td>atributo, ciclo de vida atado</td></tr>
            <tr><td><b>Realización</b></td><td>línea punteada, triángulo vacío</td><td>implementa una interfaz</td><td><code>implements</code></td></tr>
            <tr><td><b>Herencia</b></td><td>línea llena, triángulo vacío</td><td>"es un/a"</td><td><code>extends</code></td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Regla práctica para no trabarte:</b> ¿lo guarda como atributo? → asociación (o
        composición/agregación si es una colección de partes que le pertenecen). ¿Sólo lo recibe por parámetro, o lo
        crea y lo devuelve sin guardarlo? → dependencia. ¿Es un subtipo? → herencia/realización. <b>Composición vs.
        agregación:</b> si al borrar el todo desaparecen las partes, es composición.</p>
        <p><b>Multiplicidad</b> (va en los extremos de cada línea): <code>1</code> exactamente uno ·
        <code>0..1</code> cero o uno · <code>*</code> o <code>0..*</code> cero o muchos · <code>1..*</code> uno o
        muchos (al menos uno) · <code>1..3</code> entre uno y tres.</p>
        <p class="mini"><b>Errores que más restan:</b> confundir herencia con asociación (sí se penaliza fuerte) ·
        olvidar multiplicidades donde importan · no <b>nombrar</b> las asociaciones cuando hay dos entre las mismas
        clases (ej: <code>propietario</code> y <code>tenedorActual</code>) · clases <b>anémicas</b> con sólo
        getters/setters, sin comportamiento.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> en cada línea que dibujes del diagrama de dominio.</p>

        <h2>Diagrama de secuencia</h2>
        <p><b>Qué es:</b> la vista <b>dinámica</b>: quién le habla a quién, <b>en qué orden</b>, para cumplir un caso
        de uso. El tiempo corre de arriba hacia abajo.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Elemento</th><th>Qué es</th></tr></thead>
          <tbody>
            <tr><td><b>Actor</b></td><td>Quien inicia (usuario, sistema externo). Monigote, a la izquierda.</td></tr>
            <tr><td><b>Lifeline</b></td><td>Una por objeto que participa: rectángulo arriba + línea punteada vertical.</td></tr>
            <tr><td>Flecha <b>llena</b></td><td>Llamada sincrónica</td></tr>
            <tr><td>Flecha <b>abierta</b></td><td>Llamada asincrónica</td></tr>
            <tr><td>Flecha <b>punteada</b></td><td>Respuesta / return</td></tr>
            <tr><td><b>Barra de activación</b></td><td>Rectángulo fino sobre la lifeline: ese objeto está ejecutando algo</td></tr>
            <tr><td><code>alt</code> / <code>opt</code> / <code>loop</code> / <code>par</code></td><td>Fragmentos combinados: if/else, if sin else, repetición, paralelo</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando piden mostrar <b>la interacción</b> entre dos o más
        servicios para un caso de uso puntual — ahí el diagrama de clases no alcanza, hace falta éste.</p>

        <h2>Diagrama de componentes</h2>
        <p><b>Qué es:</b> muestra las <b>piezas de software</b> del sistema (servicios, módulos) y cómo dependen unas
        de otras. Es una vista <b>lógica</b>: no dice en qué máquina corre cada cosa.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Un <b>componente</b> se dibuja como un rectángulo con el <b>ícono de componente</b> (dos "pestañas" a la izquierda) — no es un rectángulo común.</li>
          <li>Lo que un componente <b>ofrece</b> se dibuja con una <b>bolita</b> (interfaz provista, estilo "lollipop").</li>
          <li>Lo que un componente <b>necesita</b> se dibuja con un <b>semicírculo</b> (interfaz requerida, estilo "socket").</li>
          <li>El semicírculo del que consume <b>abraza</b> la bolita del que provee: se lee "A requiere I, que provee B".</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> al mostrar de qué servicios está hecho el sistema y quién depende
        de quién, a nivel lógico — no de infraestructura (eso es el de despliegue).</p>

        <h2>Diagrama de despliegue</h2>
        <p><b>Qué es:</b> muestra en qué <b>nodos físicos</b> (servidores, contenedores, dispositivos) corre cada
        componente, y con qué protocolo se comunican. Es la vista de <b>infraestructura</b>.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Un <b>nodo</b> se dibuja como un <b>cubo 3D</b> — no una caja plana. Es hardware o entorno de ejecución: "Servidor de Aplicaciones", "Cloud AWS", "Dispositivo móvil".</li>
          <li>Un <b>artefacto</b> (lo que se despliega: un <code>.jar</code>, un contenedor) se dibuja como un rectángulo <b>dentro</b> del nodo.</li>
          <li>Las <b>conexiones</b> entre nodos son líneas <b>etiquetadas con el protocolo</b>: HTTP, TCP/IP, AMQP, JDBC.</li>
          <li>Para dibujar el cubo rápido: un rectángulo, y arriba y a la derecha dos paralelogramos que le dan profundidad.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando piden "diagrama de despliegue" explícitamente, o al mostrar
        cómo escala cada pieza (instancias, balanceadores) sobre hardware real.</p>

        <h1 class="sec">Sección 11 · Comunicación entre sistemas</h1>

        <h2>Sincronismo vs. asincronismo</h2>
        <p><b>Qué es:</b> en <b>sincrónico</b>, el que pide <b>espera bloqueado</b> la respuesta. En
        <b>asincrónico</b>, deja el pedido y sigue, enterándose del resultado después.</p>
        <p><b>Ejemplo:</b> llamar por teléfono versus mandar un mensaje de texto. Llamando (sincrónico), te quedás
        con el teléfono en la oreja hasta que te contestan. Mandando un mensaje (asincrónico), lo enviás y seguís con
        lo tuyo; te vas a enterar de la respuesta cuando llegue, sin quedarte esperando.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Sincrónico:</b> A llama a B y <b>queda bloqueado</b>. Si B tarda, A tarda. Simple de escribir, leer y debuggear; manejo de errores directo; permite transacciones.</li>
          <li><b>Asincrónico:</b> A deja el pedido en una <b>cola</b> y contesta al instante ("recibido"). B lo procesa cuando puede.</li>
          <li>El trade-off central: sincrónico tiene <b>acoplamiento temporal</b> (los dos tienen que estar vivos al mismo tiempo) y un pico de tráfico se transmite tal cual hacia atrás. Asincrónico <b>desacopla</b> en el tiempo, pero la consistencia pasa a ser <b>eventual</b> y el consumidor debe ser <b>idempotente</b> (los mensajes pueden reentregarse).</li>
          <li>Si vas asincrónico, queda pendiente la pregunta: <b>¿cómo se entera el usuario del resultado?</b></li>
        </ol>
        <p><b>Cuatro formas válidas de que vuelva el resultado:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Mecanismo</th><th>Cómo funciona</th><th>Cuándo conviene</th></tr></thead>
          <tbody>
            <tr><td><b>Polling</b></td><td>El cliente consulta cada N segundos hasta que el estado cambia</td><td>Simple; sirve si la espera es de segundos y hay pocos clientes</td></tr>
            <tr><td><b>Webhook / callback</b></td><td>El servidor le pega a una URL que el cliente registró, cuando termina</td><td>Integraciones entre sistemas</td></tr>
            <tr><td><b>WebSocket / SSE</b></td><td>Canal abierto: el servidor empuja el resultado al navegador</td><td>Feedback en vivo en la UI</td></tr>
            <tr><td><b>Notificación</b></td><td>Mail o push cuando termina</td><td>Procesos largos donde el usuario no se queda esperando</td></tr>
          </tbody>
        </table></div>
        <p><b>Pros de asincrónico:</b> amortigua picos de tráfico <i>(escalabilidad)</i> · el consumidor caído no tira
        abajo al emisor <i>(disponibilidad, tolerancia a fallos)</i>.</p>
        <p><b>Contras:</b> más complejo de seguir y debuggear (hace falta tracing distribuido) → se mitiga con
        observabilidad; hay que comunicar bien el estado intermedio al usuario, para que no parezca que no pasó
        nada.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "puede tardar más de un minuto en responder" → asincrónico (ningún
        request HTTP debería durar eso) · "se esperan picos de tráfico" → asincrónico · "el usuario necesita ver el
        resultado al instante" → sincrónico · "periódicamente" o "quincenalmente" → <b>cron task</b>, no está
        disparado por el usuario.</p>

        <h2>Cron (tareas programadas)</h2>
        <p><b>Qué es:</b> un proceso que se ejecuta <b>solo</b>, a horarios fijos, sin que nadie lo dispare con un
        pedido.</p>
        <p><b>Ejemplo:</b> el riego automático del jardín. Nadie aprieta un botón a las 6 AM: el sistema está
        <b>programado</b> para regar todos los días a esa hora, pase lo que pase.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Se define una <b>expresión horaria</b> (en Spring, 6 campos: segundo, minuto, hora, día del mes, mes, día de la semana).</li>
          <li>El framework o el sistema operativo dispara el proceso automáticamente cuando se cumple esa hora.</li>
          <li>El proceso corre <b>sin un usuario esperando del otro lado</b>, así que puede tardar lo que necesite.</li>
          <li>Es el mecanismo típico para tareas de mantenimiento: anular formularios vencidos, mandar resúmenes, limpiar datos viejos.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> "anular automáticamente al vencer", "todos los días a tal hora",
        "una vez por semana" — nunca es algo que el usuario dispara con un clic.</p>

        <h2>Los cuatro patrones de comunicación</h2>
        <p><b>Qué es:</b> las cuatro formas básicas de que un servicio le hable a otro, según cuántos reciben el
        mensaje y si hay respuesta inmediata.</p>
        <p><b>Ejemplo:</b> cuatro formas de avisar algo. <b>Request/response</b> es preguntarle algo a una persona y
        esperar la respuesta ahí mismo. <b>Point-to-point</b> es repartir trabajo entre varios cadetes: cada pedido lo
        toma <b>uno solo</b> de ellos. <b>Pub/sub</b> es un anuncio por altoparlante: lo escuchan <b>todos</b> los que
        están cerca, cada uno con su propia copia del mensaje. <b>Fanout</b> es gritarlo sin apuntar a nadie en
        particular: va a todo el que esté conectado, sin filtro.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Request/Response:</b> sincrónico, típicamente HTTP/REST. Usalo cuando necesitás la respuesta ya y la operación es rápida.</li>
          <li><b>Point-to-point</b> (cola de trabajo): un mensaje va a <b>un solo</b> consumidor, aunque haya varios escuchando. Sirve para <b>repartir trabajo</b>: con 5 workers, cada uno toma mensajes distintos.</li>
          <li><b>Publish/Subscribe:</b> un mensaje llega a <b>todos</b> los suscriptores; cada uno recibe su copia. Sirve para <b>difundir eventos</b>.</li>
          <li><b>Fanout/Broadcast:</b> variante de pub/sub sin filtro — va a todas las colas conectadas, sin importar una clave de ruteo.</li>
        </ol>
        <p class="mini"><b>La diferencia que hay que tener clara:</b> point-to-point = reparto de carga ("procesá
        esta imagen", lo toma uno). Pub/sub = difusión ("la lesión cambió de estado", lo reciben todos). Regla
        práctica: si el mensaje es un <b>comando</b> ("hacé esto"), point-to-point. Si es un <b>evento</b> ("pasó
        esto"), pub/sub.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> al diseñar cómo se comunican dos servicios — nombrar el patrón
        correcto (no sólo "usan una cola") muestra que entendés la diferencia entre repartir y difundir.</p>

        <h2>Message broker</h2>
        <p><b>Qué es:</b> el intermediario que hace posible la comunicación asincrónica: recibe mensajes de los
        emisores y los <b>enruta</b> a los destinatarios correctos.</p>
        <p><b>Ejemplo:</b> el correo postal. Vos dejás una carta en un buzón (publicás), sin saber ni importarte
        quién la va a entregar físicamente. El sistema de correo (el broker) se encarga de rutearla hasta el
        destinatario correcto.</p>
        <p><b>Los dos que menciona la cátedra:</b></p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th></th><th>RabbitMQ</th><th>Kafka</th></tr></thead>
          <tbody>
            <tr><td>Qué es</td><td>Broker de mensajes tradicional, protocolo AMQP</td><td>Log distribuido y particionado</td></tr>
            <tr><td>Qué pasa con el mensaje</td><td>Se <b>borra</b> cuando el consumidor lo confirma (ACK)</td><td>Se <b>conserva</b> según una política de retención; cada consumidor lleva su propio offset y puede releer</td></tr>
            <tr><td>Ideal para</td><td>Colas de trabajo, tareas asincrónicas, ruteo complejo</td><td>Streams de eventos, alto volumen, varios consumidores que necesitan releer el histórico</td></tr>
          </tbody>
        </table></div>
        <p><b>Qué te da un broker que HTTP no te da:</b> desacoplamiento temporal real (el consumidor puede estar
        caído), <b>reintentos</b> automáticos, <b>dead letter queue</b> para lo que falla siempre, y la posibilidad de
        escalar sumando consumidores sin tocar al emisor.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando el enunciado necesita desacoplar dos servicios, tolerar que
        uno esté caído, o amortiguar picos de tráfico.</p>

        <h2>Orquestación vs. coreografía</h2>
        <p><b>Qué es:</b> dos formas de coordinar varios servicios en un proceso de negocio. En <b>orquestación</b>,
        un componente central dirige el flujo. En <b>coreografía</b>, cada uno reacciona a eventos, sin director.</p>
        <p><b>Ejemplo:</b> una orquesta versus una murga. En la orquesta, el director marca cada entrada: claro de
        seguir, pero si el director falla, se para todo. En la murga, nadie dirige — cada uno escucha el bombo y
        entra cuando le toca; sigue andando aunque falte alguien, pero nadie tiene la foto completa del espectáculo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Orquestación:</b> un servicio central (el orquestador) llama a cada participante <b>en orden</b> y maneja qué hacer si algo falla.</li>
          <li><b>Coreografía:</b> cada servicio publica eventos y reacciona a los que le interesan — <b>nadie</b> conoce el flujo completo.</li>
          <li>Orquestación da <b>visibilidad total</b> en un solo lugar, pero el orquestador se acopla a todos y es un punto único de falla.</li>
          <li>Coreografía da <b>máximo desacoplamiento</b> — agregar un participante no toca a nadie — pero entender el flujo completo exige leer varios servicios y hace falta tracing distribuido.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Situación</th><th>Enfoque</th><th>Por qué</th></tr></thead>
          <tbody>
            <tr><td>Flujo con muchas reglas de negocio y compensaciones</td><td><b>Orquestación</b></td><td>Necesitás ver y controlar el flujo completo</td></tr>
            <tr><td>Hace falta trazabilidad estricta de punta a punta</td><td><b>Orquestación</b></td><td>Un solo lugar registra el avance</td></tr>
            <tr><td>Reacciones secundarias a un hecho ya consumado</td><td><b>Coreografía</b></td><td>"Ya pasó esto, el que quiera que reaccione"</td></tr>
            <tr><td>Muchos interesados que van cambiando</td><td><b>Coreografía</b></td><td>Sumar un consumidor no toca a nadie</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>La respuesta que mejor puntúa casi siempre es híbrida:</b> el caso de uso principal, con
        reglas estrictas y que puede necesitar abortar completo, se resuelve por <b>orquestación</b>; las reacciones
        secundarias a un hecho ya ocurrido (notificar, actualizar estadísticas) se resuelven por
        <b>coreografía</b>.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> siempre que haya un caso de uso que involucra <b>más de un
        servicio</b>, con preguntas sobre quién coordina.</p>

        <h2>Saga</h2>
        <p><b>Qué es:</b> cuando un caso de uso toca varios servicios con sus propias bases, <b>no hay transacción
        ACID posible</b>. La Saga es la alternativa: una secuencia de pasos locales, cada uno con su
        <b>compensación</b>.</p>
        <p><b>Ejemplo:</b> reservar un paquete de viaje con vuelo, hotel y auto por separado. No existe un botón que
        confirme los tres de una vez. Reservás el vuelo, después el hotel, después el auto. Si el auto no está
        disponible, no hay "deshacer mágico": <b>llamás a cancelar</b> el hotel y el vuelo — eso es la compensación.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El caso de uso se parte en <b>pasos locales</b>, cada uno con transacción propia dentro de su servicio.</li>
          <li>Cada paso define su <b>compensación</b>: la acción que lo deshace si algo falla después.</li>
          <li>Si un paso falla, se ejecutan las compensaciones de los pasos ya hechos, <b>en orden inverso</b>.</li>
          <li>Puede ser <b>orquestada</b> (un componente dispara los pasos y las compensaciones) o <b>coreografiada</b> (cada servicio reacciona con su propia compensación).</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> mencionar Saga y <b>consistencia eventual</b> en un punto de
        arquitectura con microservicios demuestra que entendés el costo real de partir la transacción en pasos.</p>

        <h1 class="sec">Sección 12 · Edge y disponibilidad</h1>

        <h2>Edge computing</h2>
        <p><b>Qué es:</b> procesar datos <b>cerca de donde se generan</b>, en vez de mandarlos todos a un servidor
        central.</p>
        <p><b>Ejemplo:</b> en vez de mandar todos los videos de las cámaras de seguridad a la nube para que analice si
        hay movimiento, cada cámara <b>detecta el movimiento localmente</b> y sólo manda el video cuando hay algo.
        Ahorrás ancho de banda y respondés más rápido.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>El dispositivo o nodo cercano al origen del dato hace el <b>procesamiento liviano</b> localmente.</li>
          <li>Sólo lo relevante —un resumen, una alerta, lo que de verdad hace falta— <b>viaja</b> al servidor central.</li>
          <li>Conviene cuando hay <b>latencia crítica</b> (no se puede esperar el ida y vuelta a la nube), <b>mucho volumen</b> de datos que no vale la pena transmitir entero, o necesitás que funcione <b>aunque se corte la conexión</b>.</li>
          <li>También ayuda a la <b>privacidad</b>: los datos no salen del dispositivo.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> cámaras inteligentes, autos autónomos, IoT industrial. Y el
        <b>CDN</b> es, en los hechos, una forma de edge para contenido estático.</p>

        <h2>Disponibilidad, en profundidad</h2>
        <p><b>Qué es:</b> el conjunto de técnicas para que el sistema <b>siga funcionando</b> aunque algo falle.</p>
        <p><b>Ejemplo:</b> un hospital con un solo generador eléctrico versus uno con dos. Con uno solo, si falla, se
        corta la luz del quirófano (punto único de falla). Con dos, si uno falla, el otro toma la carga
        <b>automáticamente</b> sin que nadie lo note (failover).</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Concepto</th><th>Qué es</th></tr></thead>
          <tbody>
            <tr><td><b>Alta disponibilidad (HA)</b></td><td>El sistema sigue funcionando ante fallas, vía <b>redundancia</b></td></tr>
            <tr><td><b>SLA</b></td><td>Compromiso formal de disponibilidad. 99,9% ≈ 8,7 h caído al año; 99,99% ≈ 52 min</td></tr>
            <tr><td><b>SPOF</b> (punto único de falla)</td><td>Componente cuyo fallo tira todo el sistema. Se elimina duplicando</td></tr>
            <tr><td><b>Failover</b></td><td>Cuando falla un componente, otro toma su lugar automáticamente</td></tr>
            <tr><td><b>Circuit breaker</b></td><td>Corta las llamadas a un servicio que está fallando, en vez de esperar su timeout</td></tr>
            <tr><td><b>Degradación elegante</b></td><td>Si un servicio secundario falla, el sistema sigue funcionando con menos funcionalidad en vez de caerse entero</td></tr>
          </tbody>
        </table></div>
        <p><b>Cómo funciona el circuit breaker, el más usado:</b></p>
        <ol>
          <li>Integrás un servicio externo que puede fallar o demorar.</li>
          <li>El circuit breaker <b>detecta</b> que está fallando seguido.</li>
          <li><b>Deja de llamarlo</b> por un tiempo: falla rápido en vez de hacer esperar al usuario el timeout completo.</li>
          <li>Después de un rato, prueba de nuevo con cuidado (una llamada de prueba) antes de volver a confiar del todo.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> "¿qué pasa si el externo se cae?" — circuit breaker + reintentos
        con backoff es la respuesta completa. Todo esto ataca la <b>disponibilidad</b> de la tríada CIA (sección
        14).</p>

        <h1 class="sec">Sección 13 · Testing</h1>

        <h2>Tipos de prueba y la pirámide</h2>
        <p><b>Qué es:</b> distintos niveles de prueba, desde la más chica y rápida hasta la más completa y lenta.</p>
        <p><b>Ejemplo:</b> probar un auto nuevo. Primero se prueba <b>cada pieza por separado</b> en el banco (el
        motor, los frenos) — eso es una prueba unitaria. Después se prueba que las piezas <b>funcionen juntas</b>
        (integración). Por último, alguien lo <b>maneja de principio a fin</b> como lo haría un cliente real
        (end-to-end). Cuanto más completa la prueba, más cara y más lenta es.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Tipo</th><th>Qué prueba</th></tr></thead>
          <tbody>
            <tr><td><b>Unitaria</b></td><td>Una clase <b>aislada</b>, con mocks para sus dependencias. Rápida.</td></tr>
            <tr><td><b>De integración</b></td><td>Que varias piezas funcionen <b>juntas</b> (ej: service + repositorio real)</td></tr>
            <tr><td><b>Funcional / end-to-end</b></td><td>El sistema completo <b>desde afuera</b>, como lo usaría un usuario</td></tr>
            <tr><td><b>De carga</b></td><td>Comportamiento con el <b>volumen esperado</b></td></tr>
            <tr><td><b>De stress</b></td><td>Comportamiento <b>más allá del límite</b>, para ver dónde rompe</td></tr>
            <tr><td><b>De regresión</b></td><td>Que <b>lo que andaba siga andando</b> después de un cambio</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> cuando piden cómo se asegura la calidad de un cambio, o qué tipo de
        prueba corresponde a un escenario dado.</p>

        <h2>Mocking y dobles de prueba</h2>
        <p><b>Qué es:</b> un <b>doble de prueba</b> es un objeto falso que reemplaza a una dependencia real, para
        testear una clase <b>aislada</b>.</p>
        <p><b>Ejemplo:</b> un actor de reparto en un ensayo de teatro. No siempre está disponible el actor principal
        para ensayar una escena puntual; alguien más se para en su lugar y dice las líneas que hacen falta para que el
        resto del elenco pueda practicar. No es el actor real, pero <b>cumple la función</b> necesaria para el
        ensayo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>No querés que tu test dependa de una base real ni de una API externa — lento, frágil, puede estar caída.</li>
          <li>Reemplazás esa dependencia por un <b>doble</b>, según lo que necesites probar.</li>
          <li>Controlás exactamente qué devuelve el doble, para probar casos específicos: ¿qué pasa si el repo devuelve vacío? ¿si la API falla?</li>
          <li>Sólo podés mockear una dependencia <b>si se inyecta</b>. Si la clase hace <code>new MySQLRepo()</code> adentro, no hay forma de reemplazarla — por eso inyección de dependencias y testing van de la mano.</li>
        </ol>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Doble</th><th>Qué hace</th></tr></thead>
          <tbody>
            <tr><td><b>Dummy</b></td><td>Se pasa pero no se usa (rellena un parámetro)</td></tr>
            <tr><td><b>Stub</b></td><td>Devuelve respuestas fijas preprogramadas</td></tr>
            <tr><td><b>Mock</b></td><td>Además <b>verifica</b> que se lo haya llamado como se esperaba</td></tr>
            <tr><td><b>Fake</b></td><td>Implementación simplificada que <b>funciona</b> de verdad (ej: repositorio en memoria)</td></tr>
            <tr><td><b>Spy</b></td><td>Envuelve al objeto real y <b>registra</b> las llamadas</td></tr>
          </tbody>
        </table></div>
        <p><b>Cuándo lo nombrás en el parcial:</b> al justificar por qué una dependencia se inyecta (DIP) en vez de
        instanciarse directo — la testabilidad es la razón concreta.</p>

        <h2>Validación vs. verificación</h2>
        <p><b>Qué es:</b> dos preguntas distintas sobre la calidad de un sistema. <b>Verificación</b>: ¿lo construimos
        <b>correctamente</b>? <b>Validación</b>: ¿construimos el producto <b>correcto</b>?</p>
        <p><b>Ejemplo:</b> un sastre que te cose un traje exactamente como el molde que le diste, perfecto, sin un
        error de costura — pero el molde que vos elegiste no es para la ocasión que necesitabas. La costura está
        <b>verificada</b> (cumple el molde a la perfección) pero el traje no está <b>validado</b> (no era lo que hacía
        falta).</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Verificación:</b> ¿cumple la especificación? ¿está bien hecho según lo que pedimos? — "¿lo hicimos bien?"</li>
          <li><b>Validación:</b> ¿es lo que el usuario necesita de verdad? — "¿hicimos lo correcto?"</li>
          <li>Un sistema puede <b>pasar la verificación</b> (cumple perfecto la especificación) y <b>fallar la validación</b> (la especificación estaba mal, no era lo que el usuario quería).</li>
          <li>Las dos son necesarias: una sin la otra no alcanza.</li>
        </ol>
        <p class="mini"><b>Sobre el testing en general:</b> un test bien diseñado es el que <b>tiene alta
        probabilidad de encontrar defectos</b>, no el que siempre pasa. El testing muestra la <i>presencia</i> de
        errores, nunca su ausencia.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> suele aparecer como V/F de teoría — la distinción exacta entre las
        dos palabras es lo que se evalúa.</p>

        <h1 class="sec">Sección 14 · Seguridad</h1>

        <h2>La tríada CIA</h2>
        <p><b>Qué es:</b> las tres propiedades que toda medida de seguridad busca proteger: <b>Confidencialidad</b>,
        <b>Integridad</b> y <b>Disponibilidad</b>.</p>
        <p><b>Ejemplo:</b> una caja fuerte de banco. <b>Confidencialidad</b>: nadie no autorizado ve qué hay adentro.
        <b>Integridad</b>: nadie te cambia un fajo de billetes por papeles. <b>Disponibilidad</b>: el banco abre y
        podés sacar tu plata cuando la necesitás. Si falla cualquiera de las tres, el banco no cumple su función, aunque
        las otras dos estén perfectas.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Confidencialidad:</b> que la información la vean <b>sólo los autorizados</b> — se logra con cifrado, control de accesos, autenticación, mínimo privilegio.</li>
          <li><b>Integridad:</b> que la información <b>no se modifique</b> sin autorización, ni por un atacante ni por un error — se logra con hashes, firmas digitales, bitácoras de auditoría, transacciones.</li>
          <li><b>Disponibilidad:</b> que la información esté <b>accesible cuando se la necesita</b> — se logra con redundancia, backups, balanceo de carga, protección contra DoS.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> toda medida de seguridad que propongas se puede atar a <b>una</b> de
        estas tres — nombrarla explícito muestra que entendés para qué sirve, no sólo que la memorizaste.</p>

        <h2>Autenticación vs. autorización</h2>
        <p><b>Qué es:</b> <b>autenticación</b> es verificar <b>quién sos</b>; <b>autorización</b> es verificar
        <b>qué podés hacer</b>, una vez que ya se sabe quién sos.</p>
        <p><b>Ejemplo:</b> entrar a un edificio de oficinas. En la entrada mostrás tu credencial (autenticación: sos
        vos). Adentro, la tarjeta sólo abre <b>las puertas</b> que te corresponden según tu cargo (autorización):
        estar identificado no te da acceso a todo.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li><b>Autenticación</b> se basa en factores: algo que <b>sabés</b> (contraseña), algo que <b>tenés</b> (token, celular), algo que <b>sos</b> (huella, cara). <b>MFA</b> combina dos o más. Si falla → <code>401</code>.</li>
          <li><b>Autorización</b> se resuelve con modelos: <b>RBAC</b> (permisos por rol: médico, administrativo) o <b>ABAC</b> (permisos por atributos del sujeto, el recurso y el contexto). Si falla → <code>403</code>.</li>
          <li><b>RBAC</b> dice "los médicos pueden ver historias clínicas". <b>ABAC</b> dice "un médico puede ver la historia <i>del paciente que tiene asignado</i>, <i>durante su turno</i>, <i>desde la red de la clínica</i>" — más expresivo, más caro de implementar.</li>
        </ol>
        <p><b>Cuándo lo nombrás en el parcial:</b> si el enunciado menciona <b>roles claros</b> (admin, usuario,
        entidad) → RBAC. Si menciona <b>condiciones contextuales</b> (horario, ubicación) → ABAC.</p>

        <h2>Hashing y cifrado</h2>
        <p><b>Qué es:</b> el <b>hash</b> es una función de un solo sentido (no se puede volver al original); el
        <b>cifrado</b> es reversible con la clave correcta.</p>
        <p><b>Ejemplo:</b> una licuadora versus una caja con llave. La licuadora (hash) convierte la fruta en jugo:
        imposible reconstruir la fruta original, pero podés comparar si dos licuados <b>parten de lo mismo</b> con el
        mismo proceso. La caja con llave (cifrado) guarda algo <b>intacto</b>: con la llave correcta, lo recuperás tal
        cual estaba.</p>
        <p><b>Cómo funciona:</b></p>
        <ol>
          <li>Las contraseñas se <b>hashean</b>, nunca se guardan en texto plano. SHA-256 solo es <b>demasiado rápido</b> para contraseñas —un atacante prueba miles de millones por segundo—; se usan funciones <b>lentas</b> a propósito: bcrypt, scrypt, Argon2.</li>
          <li>Se agrega un <b>salt</b> único por usuario antes de hashear: sin eso, dos usuarios con la misma contraseña tendrían el mismo hash, y una tabla precalculada (rainbow table) las revienta a las dos de una.</li>
          <li>El <b>cifrado simétrico</b> (AES) usa una sola clave para cifrar y descifrar: rápido, ideal para datos en reposo, pero hay que distribuir la clave de forma segura.</li>
          <li>El <b>cifrado asimétrico</b> (RSA) usa un par de claves: pública para cifrar, privada para descifrar. Resuelve la distribución de claves, pero es más lento — por eso HTTPS usa asimétrico sólo para negociar una clave simétrica de sesión, y cifra el resto del tráfico con esa, rápida.</li>
        </ol>
        <p class="mini"><b>Ni el administrador debe poder ver las contraseñas.</b> Por eso "olvidé mi contraseña"
        siempre manda un link para <b>crear una nueva</b>, nunca la actual.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> contraseñas → hash con salt. Datos que hay que poder <b>leer</b>
        después (un documento, un número de tarjeta) → cifrado.</p>

        <h2>Modelos de control de acceso</h2>
        <p><b>Qué es:</b> cuatro formas de decidir <b>quién puede acceder a qué</b>, de menos a más flexible.</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Modelo</th><th>Quién decide</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><b>DAC</b> (discrecional)</td><td>El <b>dueño</b> del recurso decide quién accede</td><td>Permisos de archivos en Linux</td></tr>
            <tr><td><b>MAC</b> (obligatorio)</td><td>El <b>sistema</b> impone reglas según clasificaciones</td><td>Ámbito militar: confidencial / secreto</td></tr>
            <tr><td><b>RBAC</b> (por rol)</td><td>Permisos a <b>roles</b>, y roles a usuarios</td><td>El más común en sistemas de gestión</td></tr>
            <tr><td><b>ABAC</b> (por atributos)</td><td>Se evalúan atributos del sujeto, el recurso y el contexto</td><td>"puede si es médico Y está en horario laboral Y el paciente le está asignado"</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Datos en tránsito vs. en reposo:</b> en tránsito se protegen con <b>TLS/HTTPS</b> en todas
        las conexiones, también entre servicios internos. En reposo, con cifrado de disco o, para campos puntuales muy
        sensibles, <b>cifrado a nivel de columna</b>, con las claves administradas en un <b>KMS</b> externo, nunca en
        el mismo motor que los datos.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> "¿qué mecanismo propone para brindar confidencialidad en los datos
        <b>almacenados</b>?" es una pregunta de final habitual — la respuesta completa es cifrado a nivel de columna +
        KMS + control de acceso por rol.</p>

        <h2>JWT, OAuth2 y OIDC</h2>
        <p><b>Qué es:</b> un <b>JWT</b> es un token autocontenido y firmado para autenticación en APIs. <b>OAuth2</b>
        resuelve delegar acceso ("esta app puede leer tu calendario, nada más"). <b>OIDC</b> agrega identidad arriba de
        OAuth2 — es lo que hace posible "iniciar sesión con Google".</p>
        <p><b>Ejemplo de JWT:</b> una entrada de cine con un código QR impreso. Cualquiera puede <b>leer</b> lo que
        dice la entrada (la función, la butaca) con sólo mirarla — no está en secreto. Pero el <b>sello</b> de la
        entrada demuestra que es auténtica: si alguien la falsifica o la altera, el sello no coincide.</p>
        <p><b>Cómo funciona el JWT:</b></p>
        <ol>
          <li>Tiene tres partes: <code>header.payload.firma</code>. El payload lleva los <b>claims</b>: quién sos, tus roles, cuándo vence.</li>
          <li>El servidor <b>valida la firma</b> con su clave y ya sabe quién sos y qué roles tenés, <b>sin consultar la base</b> ni mantener sesión — eso mantiene los servicios stateless.</li>
          <li>El JWT está <b>firmado, no cifrado</b>: cualquiera que lo intercepte puede leer el payload (es Base64, no criptografía). La firma sólo garantiza que <b>nadie lo modificó</b>.</li>
          <li>Revocar un token antes de que expire es difícil; por eso se usan expiraciones <b>cortas</b> más <b>refresh tokens</b> para renovarlo.</li>
        </ol>
        <p class="mini"><b>Conclusión que vale puntos:</b> <b>nunca</b> metas datos sensibles en el payload, y siempre
        viajá por HTTPS.</p>
        <p><b>OAuth2 + OIDC, el flujo de "iniciar sesión con Google":</b> la app redirige al login de Google; el
        usuario ingresa sus credenciales ahí —<b>la app nunca las ve</b>—; Google devuelve un código que la app
        intercambia por tokens; con eso, la sesión queda iniciada.</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> cualquier API que necesite saber quién llama, sin mantener sesión
        en memoria.</p>

        <h2>OWASP Top 10</h2>
        <p><b>Qué es:</b> una lista de los riesgos de seguridad <b>más comunes</b> en aplicaciones web, publicada por
        OWASP (Open Worldwide Application Security Project).</p>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Ataque</th><th>Qué hace</th><th>Cómo se previene</th></tr></thead>
          <tbody>
            <tr><td><b>Inyección (SQL, etc.)</b></td><td>Mete código en un campo de entrada: <code>' OR 1=1 --</code></td><td><b>Consultas parametrizadas</b> (PreparedStatement / ORM). Nunca concatenar strings</td></tr>
            <tr><td><b>XSS</b></td><td>Inyecta JavaScript que se ejecuta en el navegador de otros usuarios</td><td>Escapar toda salida, Content-Security-Policy, cookies <code>HttpOnly</code></td></tr>
            <tr><td><b>CSRF</b></td><td>Te hace ejecutar una acción sin querer, usando tu sesión activa</td><td>Tokens anti-CSRF, cookies <code>SameSite</code></td></tr>
            <tr><td><b>Pérdida de control de acceso</b></td><td>Cambiás el id en la URL y ves datos de otro</td><td>Validar la autorización <b>en el servidor</b>, en cada request, sobre cada recurso</td></tr>
            <tr><td><b>DoS / DDoS</b></td><td>Satura el servicio: ataca la <b>disponibilidad</b></td><td>Rate limiting, WAF, CDN, autoescalado</td></tr>
            <tr><td><b>Fallos criptográficos</b></td><td>Cifrado débil o mal implementado</td><td>Algoritmos estándar (AES, RSA), nunca "inventar" cifrado propio</td></tr>
          </tbody>
        </table></div>
        <p class="mini"><b>Mecanismos según cuándo actúan:</b> <b>preventivos</b> (antes del hecho: cifrado, firewall,
        validación de entradas) · <b>detectivos</b> (avisan y registran: logs, auditoría, monitoreo) ·
        <b>correctivos</b> (después del hecho: backups, plan de recuperación, parches).</p>
        <p><b>Cuándo lo nombrás en el parcial:</b> al justificar cualquier mecanismo de seguridad, clasificándolo por
        <b>cuándo actúa</b> y por <b>qué parte de la tríada CIA protege</b>.</p>

        <h1 class="sec">Preguntas para autoevaluarme</h1>
        <p class="mini">Dos por sección, 28 en total. Tapá las respuestas (están en la hoja siguiente) y contestá
        <b>en voz alta</b>, como si fuera oral. Si no podés explicarlo sin leer, todavía no lo sabés.</p>

        <div class="autoeval">
          <h2>1 · POO para modelar</h2>
          <ol>
            <li>¿Cuándo una relación entre dos clases es herencia y cuándo es composición? Dá el criterio, no sólo un ejemplo.</li>
            <li>¿Cuál es la diferencia entre entidad y value object, y por qué importa en el diagrama de dominio?</li>
          </ol>

          <h2>2 · Cualidades y code smells</h2>
          <ol start="3">
            <li>¿Qué diferencia hay entre una cualidad de diseño y un atributo de calidad? Dá un ejemplo de cada uno.</li>
            <li>Te muestran una clase <code>UtilsHelper</code> con quince métodos que no comparten atributos. ¿Qué smell es, qué principio viola y cómo lo arreglás?</li>
          </ol>

          <h2>3 · Principios SOLID</h2>
          <ol start="5">
            <li>El enunciado dice "a futuro pueden agregarse más tipos de notificación". ¿Qué principio está pidiendo y qué patrón lo resuelve típicamente?</li>
            <li>¿Por qué DIP es el principio detrás de Adapter? Explicá la relación.</li>
          </ol>

          <h2>4 · Patrones creacionales</h2>
          <ol start="7">
            <li>¿Cuándo conviene Builder y cuándo es sobreingeniería?</li>
            <li>¿Qué diferencia a Simple Factory de Factory Method?</li>
          </ol>

          <h2>5 · Patrones estructurales</h2>
          <ol start="9">
            <li>El enunciado dice "integrarse con una pasarela de pagos externa que no se puede modificar". ¿Qué patrón aplicás y por qué?</li>
            <li>¿Cuándo Composite es la respuesta correcta y cuándo es una asociación común disfrazada?</li>
          </ol>

          <h2>6 · Patrones de comportamiento</h2>
          <ol start="11">
            <li>Un pedido pasa por los estados Pendiente → Confirmado → Enviado → Entregado, y cada estado permite o prohíbe ciertas acciones. ¿Qué patrón aplicás y por qué no State vs. Strategy?</li>
            <li>¿Qué tienen en común todos los patrones de comportamiento de esta sección, en términos del mecanismo de POO que usan por debajo?</li>
          </ol>

          <h2>7 · Elegir y justificar un patrón</h2>
          <ol start="13">
            <li>Dá la fórmula completa de cuatro partes para justificar un patrón en el parcial.</li>
            <li>¿Cuál es la pregunta que te tenés que hacer antes de escribir cualquier patrón, para evitar la sobreingeniería?</li>
          </ol>

          <h2>8 · Cliente-servidor y la web</h2>
          <ol start="15">
            <li>¿Por qué PUT es idempotente y POST no? Dá un ejemplo concreto de qué pasaría mal si POST lo fuera.</li>
            <li>Diseñá el endpoint para "cancelar un turno". ¿Por qué <code>POST /cancelarTurno</code> está mal?</li>
          </ol>

          <h2>9 · Cómo se arma el backend</h2>
          <ol start="17">
            <li>¿Qué regla de dependencia tienen que respetar las capas, y por qué el dominio no debería depender de JPA directamente?</li>
            <li>¿Cuál es la diferencia entre una biblioteca y un framework, en una frase?</li>
          </ol>

          <h2>10 · Diagramas UML</h2>
          <ol start="19">
            <li>¿Cómo se distingue en el diagrama de clases una composición de una agregación? Dá el criterio.</li>
            <li>En un diagrama de componentes, ¿qué significan la bolita y el semicírculo, y cómo se leen juntos?</li>
          </ol>

          <h2>11 · Comunicación entre sistemas</h2>
          <ol start="21">
            <li>¿Cuál es la diferencia entre point-to-point y pub/sub? Dá un ejemplo de cada uno.</li>
            <li>¿Cuándo conviene orquestación y cuándo coreografía? ¿Por qué la mejor respuesta suele ser híbrida?</li>
          </ol>

          <h2>12 · Edge y disponibilidad</h2>
          <ol start="23">
            <li>¿Qué hace un circuit breaker y por qué es mejor que dejar que cada llamada espere su timeout completo?</li>
            <li>¿Qué es un SPOF y cómo se elimina?</li>
          </ol>

          <h2>13 · Testing</h2>
          <ol start="25">
            <li>¿Por qué sólo podés mockear una dependencia si está inyectada? ¿Qué principio habilita esto?</li>
            <li>Un sistema cumple perfecto la especificación que le dieron, pero el usuario dice que no es lo que necesitaba. ¿Pasó la verificación, la validación, las dos o ninguna?</li>
          </ol>

          <h2>14 · Seguridad</h2>
          <ol start="27">
            <li>¿Por qué las contraseñas se hashean con un algoritmo lento y con salt, en vez de un hash rápido como SHA-256 sin más?</li>
            <li>Explicá por qué un JWT interceptado se puede <b>leer</b> pero no se puede <b>modificar</b> sin que se note.</li>
          </ol>
        </div>

        <h1 class="sec">Respuestas</h1>
        <p class="mini">No tienen que salir textuales: si dijiste lo mismo con otras palabras, está bien.</p>

        <div class="autoeval">
          <h2>1 · POO para modelar</h2>
          <ol>
            <li>El criterio es: "¿B <b>es un</b> tipo de A, <b>siempre</b> y sin excepciones?" Si sí, herencia. Si en cambio "B <b>tiene o usa</b> a C, pero C podría cambiarse o faltar", es composición. El error típico es usar herencia para "ahorrar código" cuando la relación real es "tiene": un <code>Pedido</code> no <b>es</b> un <code>Cliente</code>, <b>tiene</b> un cliente.</li>
            <li>Una <b>entidad</b> tiene identidad propia: dos entidades con los mismos datos son dos cosas distintas (necesitan una PK). Un <b>value object</b> se define sólo por su valor: dos con los mismos datos son, a efectos prácticos, el mismo (y suelen ser inmutables). Importa porque un value object se dibuja embebido dentro de su entidad, no como una tabla/clase aparte con su propia clave.</li>
          </ol>

          <h2>2 · Cualidades y code smells</h2>
          <ol start="3">
            <li>La <b>cualidad de diseño</b> se mira en el diagrama de clases (acoplamiento, cohesión, extensibilidad): es sobre cómo están hechas las clases. El <b>atributo de calidad</b> es un requerimiento no funcional del sistema corriendo (performance, disponibilidad, seguridad), normado por ISO/IEC 25010.</li>
            <li>Es un <b>God Class</b> (hace demasiadas cosas sin relación entre sí), que viola <b>SRP</b>. Se arregla <b>extrayendo clases</b>, una por cada motivo de cambio distinto que tenga mezclado.</li>
          </ol>

          <h2>3 · Principios SOLID</h2>
          <ol start="5">
            <li>Está pidiendo <b>OCP</b> (abierto a extensión, cerrado a modificación): agregar un tipo nuevo no debería obligar a modificar el código existente. Lo resuelve típicamente <b>Strategy</b> (si cada tipo tiene su propia lógica intercambiable) o <b>Factory Method</b> (si lo que varía es la creación).</li>
            <li>DIP dice que los módulos de alto nivel no deben depender de los de bajo nivel, sino de abstracciones. Adapter <b>es</b> una aplicación directa: tu dominio depende de una interfaz propia (la abstracción), y el Adapter —un detalle de bajo nivel— es quien implementa esa interfaz y traduce hacia el sistema externo. Si cambiás de proveedor, cambiás el Adapter, nunca el dominio.</li>
          </ol>

          <h2>4 · Patrones creacionales</h2>
          <ol start="7">
            <li>Conviene cuando el objeto tiene <b>varios atributos opcionales</b> con combinaciones reales que armar paso a paso. Es sobreingeniería cuando el objeto tiene 2 o 3 atributos, todos obligatorios: ahí un constructor normal alcanza y se lee mejor.</li>
            <li><b>Simple Factory</b>: un método con un <code>switch</code> que recibe un <b>parámetro</b> y decide qué crear — la decisión está en un solo lugar externo. <b>Factory Method</b>: no hay parámetro ni switch; <b>cada subclase</b> decide qué crear, completando un método abstracto de la clase base que define el algoritmo general.</li>
          </ol>

          <h2>5 · Patrones estructurales</h2>
          <ol start="9">
            <li><b>Adapter.</b> El enunciado dice explícitamente "no se puede modificar" sobre un sistema externo — la frase dispara el patrón directo. Tu dominio define su propia interfaz; una clase Adapter la implementa y traduce hacia el formato de la pasarela, sin que el dominio conozca ese formato.</li>
            <li>Es Composite cuando hay un <b>árbol de verdad</b>: un nodo que puede contener nodos <b>del mismo tipo</b>, con profundidad arbitraria (categorías que contienen categorías). Es una asociación común si es una lista plana de un solo nivel ("un pedido tiene ítems"), sin esa recursividad.</li>
          </ol>

          <h2>6 · Patrones de comportamiento</h2>
          <ol start="11">
            <li><b>State.</b> El comportamiento cambia según el estado y hay un <b>orden</b> fijo entre estados que el propio objeto respeta avanzando solo por su ciclo de vida. No es Strategy porque ahí el <b>cliente</b> elige la variante desde afuera; acá el objeto decide su propia transición al terminar cada paso.</li>
            <li>Todos se apoyan en el <b>polimorfismo</b>: distintas clases implementan la misma interfaz, y quien las usa programa contra la interfaz sin preguntar de qué tipo concreto se trata con un <code>if</code>.</li>
          </ol>

          <h2>7 · Elegir y justificar un patrón</h2>
          <ol start="13">
            <li>"Usé [Patrón] porque [frase del enunciado], lo cual cumple [principio SOLID] y favorece [cualidad o atributo]." Las cuatro partes: patrón, evidencia textual, principio, cualidad ganada.</li>
            <li>"¿Puedo señalar la frase exacta del enunciado que lo justifica?" Si no podés, probablemente sea sobreingeniería y reste puntos en vez de sumar.</li>
          </ol>

          <h2>8 · Cliente-servidor y la web</h2>
          <ol start="15">
            <li>PUT <b>reemplaza</b> el recurso completo: hacerlo una vez o cinco veces deja el recurso en el <b>mismo estado final</b>. POST <b>crea</b> algo nuevo cada vez que se ejecuta: si no fuera idempotente y hubiera que reintentar por una falla de red, tres reintentos de "crear una reserva" crearían <b>tres reservas distintas</b> en vez de una.</li>
            <li><code>POST /turnos/{id}/cancelacion</code> (o <code>PATCH /turnos/{id}</code> cambiando el estado). <code>POST /cancelarTurno</code> está mal porque usa un <b>verbo propio en la URL</b> en vez de un sustantivo: en REST las URLs son recursos, y la acción la da el método HTTP, no el nombre de la ruta.</li>
          </ol>

          <h2>9 · Cómo se arma el backend</h2>
          <ol start="17">
            <li>Las capas de arriba conocen a las de abajo, <b>nunca al revés</b>. El dominio no debería depender de JPA directamente porque eso lo <b>acopla</b> a un detalle técnico: si mañana cambia el motor de base, habría que tocar las reglas de negocio. La solución es que el dominio defina una interfaz (Repository) y la infraestructura la implemente (DIP).</li>
            <li>En una biblioteca, <b>vos</b> llamás al código cuando lo necesitás (control directo); en un framework, <b>el framework te llama a vos</b> (inversión de control — "no nos llames, nosotros te llamamos").</li>
          </ol>

          <h2>10 · Diagramas UML</h2>
          <ol start="19">
            <li>Si al <b>borrar el todo desaparecen las partes</b>, es composición (rombo lleno). Si las partes <b>pueden existir por su cuenta</b> aunque el todo se borre, es agregación (rombo vacío).</li>
            <li>La <b>bolita</b> (lollipop) es la interfaz <b>provista</b>: lo que un componente ofrece. El <b>semicírculo</b> (socket) es la interfaz <b>requerida</b>: lo que un componente necesita. Se leen juntos abrazados: "el componente del semicírculo <b>requiere</b> la interfaz que provee el componente de la bolita".</li>
          </ol>

          <h2>11 · Comunicación entre sistemas</h2>
          <ol start="21">
            <li><b>Point-to-point:</b> un mensaje lo consume <b>uno solo</b> de los consumidores — reparto de trabajo ("procesá esta imagen", con varios workers compitiendo). <b>Pub/sub:</b> un mensaje lo reciben <b>todos</b> los suscriptos, cada uno con su copia — difusión de un evento ("la lesión cambió de estado").</li>
            <li><b>Orquestación</b> cuando hace falta ver y controlar el flujo completo, con reglas de negocio estrictas y posibles compensaciones. <b>Coreografía</b> cuando son reacciones secundarias a un hecho ya ocurrido, con muchos interesados que pueden cambiar. La mejor respuesta suele ser híbrida porque el caso de uso <b>principal</b> necesita control estricto, pero las reacciones <b>secundarias</b> (notificar, actualizar estadísticas) no necesitan que nadie las coordine ni se acoplen al flujo principal.</li>
          </ol>

          <h2>12 · Edge y disponibilidad</h2>
          <ol start="23">
            <li>Detecta que un servicio externo está fallando seguido y <b>deja de llamarlo</b> por un tiempo, fallando rápido en vez de hacer esperar al usuario el timeout completo cada vez. Es mejor porque evita gastar recursos (hilos, conexiones) esperando a un servicio que ya sabés que no va a responder, y evita la falla en cascada.</li>
            <li>Un <b>punto único de falla</b> (SPOF) es un componente cuyo fallo tira todo el sistema abajo. Se elimina <b>duplicando</b> ese componente (redundancia) y agregando failover automático para que el duplicado tome la carga sin intervención manual.</li>
          </ol>

          <h2>13 · Testing</h2>
          <ol start="25">
            <li>Porque si la clase crea su dependencia con <code>new</code> adentro del propio código, no hay forma de reemplazarla desde el test. Al <b>inyectarla</b> (recibirla como parámetro o por constructor), el test puede pasarle un doble en su lugar. El principio que habilita esto es <b>DIP</b> (depender de abstracciones, inyectadas desde afuera).</li>
            <li>Pasó la <b>verificación</b> (cumple la especificación tal como se la dieron) pero <b>falló la validación</b> (no es lo que el usuario necesitaba de verdad). Las dos son necesarias; una sin la otra no alcanza.</li>
          </ol>

          <h2>14 · Seguridad</h2>
          <ol start="27">
            <li>Porque SHA-256 es <b>demasiado rápido</b>: un atacante que consigue la base puede probar miles de millones de contraseñas por segundo con una GPU. Un algoritmo lento a propósito (bcrypt, Argon2) hace que cada intento sea costoso, y el <b>salt</b> evita que dos usuarios con la misma contraseña tengan el mismo hash, inutilizando las tablas precalculadas (rainbow tables).</li>
            <li>El payload de un JWT está codificado en <b>Base64, no cifrado</b>: cualquiera puede decodificarlo y leerlo sin ninguna clave, por eso nunca debe llevar datos sensibles. Pero la <b>firma</b> se calcula con una clave que sólo el emisor tiene: si alguien altera el payload, al verificar la firma <b>no va a coincidir</b>, y el servidor rechaza el token. La firma protege la integridad, no la confidencialidad.</li>
          </ol>
        </div>

        <div class="callout key no-print-modelo">
          <div class="callout-title">Lo que sigue</div>
          <p>Si estas 28 las contestás sin mirar, seguí con los patrones uno por uno en detalle: cada página tiene
          además su diagrama UML, cómo dibujarlo a mano y un mini-ejercicio.</p>
          <button class="btn" data-go="patrones-intro" type="button">Ir a los patrones de diseño</button>
          <button class="btn" data-go="p2-fundamentos" type="button">Apunte del 2º parcial</button>
        </div>
      `;
    },
  });
})();

