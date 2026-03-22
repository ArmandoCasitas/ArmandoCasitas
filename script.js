const topics = [
  {
    id: 'A',
    title: 'Topic A - Space, time and motion',
    description:
      'Incluye cinemática, fuerzas y momento, trabajo, energía y potencia, mecánica de cuerpo rígido y relatividad especial.',
    questions: [
      ['¿Qué magnitud describe el cambio de posición respecto al tiempo?', ['Velocidad', 'Potencia', 'Presión', 'Carga'], 0, 'La velocidad mide cuánto cambia la posición por unidad de tiempo.'],
      ['Si la aceleración es constante y positiva, la pendiente de la gráfica velocidad-tiempo es…', ['Cero', 'Negativa', 'Positiva', 'Infinita'], 2, 'En una gráfica v-t, la pendiente representa la aceleración.'],
      ['La unidad SI del momento lineal es…', ['kg·m/s', 'N/m', 'J/s', 'kg/m³'], 0, 'El momento lineal es masa por velocidad, así que se expresa en kg·m/s.'],
      ['Cuando la fuerza resultante sobre un objeto es cero, el objeto…', ['Debe detenerse', 'Tiene aceleración constante distinta de cero', 'Puede seguir con velocidad constante', 'Pierde masa'], 2, 'Según la primera ley de Newton, una fuerza neta nula implica velocidad constante o reposo.'],
      ['¿Qué área bajo una gráfica fuerza-desplazamiento representa el trabajo realizado?', ['El área total bajo la curva', 'La pendiente inicial', 'La ordenada al origen', 'La masa del objeto'], 0, 'El trabajo es la integral de la fuerza respecto al desplazamiento.'],
      ['La potencia se define como…', ['Energía almacenada por unidad de masa', 'Trabajo realizado por unidad de tiempo', 'Fuerza por distancia', 'Momento por tiempo'], 1, 'La potencia indica la rapidez con la que se transfiere energía o se realiza trabajo.'],
      ['Si el momento de una fuerza aumenta, el efecto de giro sobre un cuerpo rígido…', ['Disminuye', 'Permanece igual', 'Aumenta', 'Se anula'], 2, 'El momento o torque mide la tendencia de una fuerza a producir rotación.'],
      ['¿Qué principio explica que el momento total se conserve en un sistema aislado?', ['Conservación del momento lineal', 'Ley de Boyle', 'Ley de Ohm', 'Principio de Arquímedes'], 0, 'Sin fuerza externa neta, el momento total del sistema permanece constante.'],
      ['Un satélite en órbita circular uniforme tiene una aceleración…', ['Nula', 'Tangencial solamente', 'Centrípeta hacia el centro', 'Aleatoria'], 2, 'Aunque la rapidez sea constante, cambia la dirección de la velocidad y aparece aceleración centrípeta.'],
      ['La energía cinética depende de…', ['La altura y la masa', 'La masa y el cuadrado de la rapidez', 'La temperatura y el tiempo', 'La carga y el voltaje'], 1, 'La expresión es Ek = 1/2 mv².'],
      ['¿Qué ocurre con la energía potencial gravitatoria al elevar un objeto?', ['Disminuye siempre', 'Aumenta', 'Se vuelve negativa obligatoriamente', 'No cambia'], 1, 'A mayor altura respecto a un nivel de referencia, mayor energía potencial gravitatoria.'],
      ['En relatividad especial, la velocidad de la luz en el vacío es…', ['Variable según el observador', 'Constante para todos los observadores inerciales', 'Cero en marcos móviles', 'Mayor que infinita'], 1, 'Uno de los postulados de Einstein es que c es la misma en todos los marcos inerciales.'],
      ['La dilatación temporal implica que un reloj en movimiento respecto a un observador parece…', ['Ir más rápido', 'Ir más lento', 'Detenerse siempre', 'No cambiar'], 1, 'Para el observador externo, el tiempo propio del sistema en movimiento transcurre más lentamente.'],
      ['Si la fuerza neta y el desplazamiento tienen direcciones opuestas, el trabajo es…', ['Positivo', 'Negativo', 'Siempre cero', 'Indefinido'], 1, 'El producto escalar entre fuerza y desplazamiento es negativo cuando apuntan en sentidos opuestos.'],
      ['En una colisión perfectamente inelástica se conserva siempre…', ['La energía cinética', 'La velocidad individual', 'El momento lineal total', 'La aceleración'], 2, 'La energía cinética puede cambiar, pero el momento total se conserva si el sistema es aislado.'],
      ['La pendiente de una gráfica desplazamiento-tiempo representa…', ['La aceleración', 'La velocidad', 'La energía', 'La potencia'], 1, 'La razón de cambio del desplazamiento con el tiempo es la velocidad.'],
      ['Un objeto con masa mayor, a la misma rapidez, tiene…', ['Menor momento', 'Igual energía cinética', 'Mayor momento lineal', 'Menor inercia'], 2, 'El momento lineal p = mv aumenta si aumenta la masa.'],
      ['La condición de equilibrio rotacional requiere que…', ['La suma de torques sea cero', 'La masa sea cero', 'La velocidad angular aumente', 'La energía sea mínima'], 0, 'Para que no haya aceleración angular, el torque neto debe ser cero.'],
      ['En caída libre ideal cerca de la Tierra, todos los objetos tienen…', ['La misma aceleración g', 'La misma velocidad inicial', 'La misma masa', 'La misma energía potencial'], 0, 'Sin resistencia del aire, la aceleración gravitatoria es igual para todos.'],
      ['La distancia recorrida en una gráfica velocidad-tiempo se obtiene con…', ['La pendiente', 'El área bajo la curva', 'La masa', 'La intersección con el eje y'], 1, 'El área bajo la gráfica v-t equivale al desplazamiento, y si la velocidad es positiva, a la distancia recorrida.']]
  },
  {
    id: 'B',
    title: 'Topic B - The particulate nature of matter',
    description:
      'Incluye transferencias de energía térmica, efecto invernadero, leyes de gases, termodinámica y corriente eléctrica.',
    questions: [
      ['¿Qué modelo explica la materia como partículas en movimiento constante?', ['Modelo corpuscular', 'Modelo geocéntrico', 'Modelo nuclear planetario', 'Modelo ondulatorio puro'], 0, 'El modelo corpuscular describe la materia formada por partículas que se mueven e interaccionan.'],
      ['En conducción térmica, la energía se transfiere principalmente por…', ['Movimiento macroscópico del fluido', 'Choques entre partículas vecinas', 'Radiación ultravioleta solamente', 'Reacciones nucleares'], 1, 'La conducción ocurre por interacción microscópica entre partículas contiguas.'],
      ['¿Qué tipo de transferencia térmica no necesita medio material?', ['Conducción', 'Convección', 'Radiación', 'Evaporación'], 2, 'La radiación electromagnética puede propagarse en el vacío.'],
      ['El efecto invernadero se debe a que ciertos gases…', ['Reflejan toda la luz visible', 'Absorben y reemiten radiación infrarroja', 'Congelan la atmósfera', 'Eliminan la energía solar'], 1, 'Los gases de efecto invernadero retienen parte de la radiación infrarroja emitida por la Tierra.'],
      ['A temperatura constante, si el volumen de un gas ideal disminuye, su presión…', ['Disminuye', 'Aumenta', 'Permanece siempre igual', 'Se vuelve cero'], 1, 'Por la ley de Boyle, presión y volumen son inversamente proporcionales a T constante.'],
      ['La temperatura absoluta se mide en…', ['Celsius', 'Kelvin', 'Fahrenheit', 'Voltios'], 1, 'En física se usa la escala Kelvin para relaciones termodinámicas.'],
      ['¿Qué sucede con la energía cinética media de las partículas cuando sube la temperatura?', ['Disminuye', 'No cambia', 'Aumenta', 'Se anula'], 2, 'La temperatura está relacionada con la energía cinética media de las partículas.'],
      ['En un cambio de estado a temperatura constante, el calor absorbido se emplea en…', ['Aumentar la masa', 'Romper o modificar enlaces intermoleculares', 'Crear carga eléctrica', 'Reducir el volumen a cero'], 1, 'Durante un cambio de fase, la energía cambia la estructura intermolecular, no la temperatura.'],
      ['La primera ley de la termodinámica expresa la conservación de…', ['La masa solamente', 'La energía', 'La presión', 'La carga negativa'], 1, 'Relaciona cambio de energía interna con calor transferido y trabajo realizado.'],
      ['En un gas ideal, si aumenta el número de partículas en el mismo volumen y temperatura, la presión…', ['Aumenta', 'Disminuye', 'No cambia', 'Se hace negativa'], 0, 'Más partículas implican más choques con las paredes por unidad de tiempo.'],
      ['La corriente eléctrica es la tasa de flujo de…', ['Masa', 'Energía potencial', 'Carga', 'Fotones'], 2, 'La corriente mide cuánta carga pasa por una sección cada segundo.'],
      ['La unidad SI de la resistencia eléctrica es…', ['Amperio', 'Vatio', 'Ohmio', 'Culombio'], 2, 'La resistencia se mide en ohmios (Ω).'],
      ['Según la ley de Ohm, V = IR implica que la corriente es…', ['Directamente proporcional al voltaje si R es constante', 'Inversa a la temperatura absoluta', 'Igual a la potencia', 'Independiente de la resistencia'], 0, 'Si la resistencia se mantiene constante, al aumentar V aumenta I.'],
      ['En un circuito en serie, la corriente…', ['Se divide entre ramas', 'Es igual en todos los componentes', 'Es mayor al final', 'Es nula en el resistor'], 1, 'En serie solo hay un camino, por lo que la corriente es la misma en cada componente.'],
      ['En un circuito en paralelo, el voltaje entre ramas ideales es…', ['Diferente en cada rama', 'Igual en cada rama', 'Siempre cero', 'Mayor cuanto menor la resistencia'], 1, 'Los componentes en paralelo comparten la misma diferencia de potencial.'],
      ['El calor específico de una sustancia indica…', ['Su densidad eléctrica', 'La energía necesaria para elevar 1 kg en 1 K', 'La cantidad de moles por litro', 'El número de partículas totales'], 1, 'Relaciona el calor absorbido con masa y cambio de temperatura: Q = mcΔT.'],
      ['La convección ocurre con mayor facilidad en…', ['Sólidos rígidos', 'Fluidos', 'Vacío perfecto', 'Cristales ideales'], 1, 'La convección requiere movimiento global del material, típico en líquidos y gases.'],
      ['Si un gas ideal se comprime rápidamente, su temperatura suele…', ['Aumentar', 'Disminuir siempre a cero', 'No variar', 'Volverse negativa'], 0, 'Al hacer trabajo sobre el gas, puede aumentar su energía interna y su temperatura.'],
      ['Un aumento del CO₂ atmosférico tiende a…', ['Reducir el efecto invernadero', 'Incrementar la retención de infrarrojo', 'Eliminar la radiación solar', 'Disminuir toda convección'], 1, 'Más CO₂ favorece mayor absorción y reemisión de radiación infrarroja.'],
      ['En un resistor, la energía eléctrica se transforma principalmente en…', ['Energía gravitatoria', 'Energía térmica', 'Energía nuclear', 'Energía química solamente'], 1, 'Por efecto Joule, parte de la energía eléctrica se disipa como calor.']]
  },
  {
    id: 'C',
    title: 'Topic C - Wave behaviour',
    description:
      'Abarca movimiento armónico simple, modelo ondulatorio, fenómenos ondulatorios, ondas estacionarias y efecto Doppler.',
    questions: [
      ['Una onda transporta principalmente…', ['Materia de un extremo a otro', 'Energía e información', 'Carga neta obligatoria', 'Masa permanente'], 1, 'Las partículas del medio oscilan localmente, pero la onda transmite energía.'],
      ['La frecuencia se mide en…', ['Metros', 'Segundos', 'Hertz', 'Newton'], 2, 'Un hertz equivale a una oscilación por segundo.'],
      ['La longitud de onda es la distancia entre…', ['Dos crestas consecutivas', 'Dos tiempos sucesivos', 'Dos medios distintos', 'Velocidad y aceleración'], 0, 'La longitud de onda es el periodo espacial de la onda.'],
      ['La relación fundamental entre rapidez, frecuencia y longitud de onda es…', ['v = fλ', 'v = f/λ', 'v = λ/f²', 'v = f + λ'], 0, 'La rapidez de propagación es el producto de frecuencia por longitud de onda.'],
      ['En movimiento armónico simple, la aceleración apunta siempre…', ['En la misma dirección del desplazamiento', 'Hacia el equilibrio', 'Perpendicular al movimiento', 'Hacia afuera del sistema'], 1, 'En MAS la fuerza restauradora y la aceleración se dirigen hacia la posición de equilibrio.'],
      ['La amplitud de una onda representa…', ['La distancia total recorrida por la onda', 'El máximo desplazamiento desde el equilibrio', 'El número de ciclos por segundo', 'La energía mínima del sistema'], 1, 'La amplitud es la elongación máxima de la perturbación.'],
      ['La interferencia constructiva ocurre cuando dos ondas llegan…', ['En oposición de fase', 'En fase', 'Con frecuencia cero', 'Con distinta unidad'], 1, 'Si las crestas y valles coinciden, las amplitudes se suman.'],
      ['La difracción es más notable cuando la abertura es…', ['Mucho mayor que la longitud de onda', 'Comparable a la longitud de onda', 'Cero masa', 'Metálica obligatoriamente'], 1, 'La propagación curva aumenta cuando el tamaño de la abertura es similar a λ.'],
      ['La refracción sucede porque la onda cambia su…', ['Carga', 'Medio y rapidez', 'Frecuencia al atravesar el límite', 'Amplitud necesariamente a cero'], 1, 'Al pasar a otro medio, normalmente cambia la rapidez y por eso cambia la dirección y λ.'],
      ['En una onda transversal, las oscilaciones son…', ['Paralelas a la propagación', 'Perpendiculares a la propagación', 'Siempre circulares', 'Nulas'], 1, 'Las ondas transversales vibran de forma perpendicular al avance de la onda.'],
      ['El sonido en el aire es típicamente una onda…', ['Transversal', 'Longitudinal', 'Electromagnética', 'Estacionaria pura'], 1, 'Las moléculas del aire vibran paralelas a la dirección de propagación.'],
      ['Una onda estacionaria se forma por…', ['Superposición de dos ondas iguales en sentidos opuestos', 'Una sola onda muy rápida', 'Un campo eléctrico uniforme', 'Ausencia de reflexión'], 0, 'Las ondas estacionarias aparecen por interferencia entre una onda incidente y otra reflejada.'],
      ['Los nodos de una onda estacionaria son puntos de…', ['Máxima amplitud', 'Amplitud nula', 'Velocidad infinita', 'Energía total máxima'], 1, 'En los nodos la interferencia es destructiva todo el tiempo.'],
      ['Los vientres o antinodos son puntos de…', ['Amplitud máxima', 'Presión cero siempre', 'Frecuencia distinta', 'Fase aleatoria'], 0, 'En los antinodos la oscilación alcanza su valor máximo.'],
      ['El efecto Doppler describe el cambio aparente de…', ['Masa de la fuente', 'Frecuencia por movimiento relativo', 'Longitud física del emisor', 'Resistencia del medio'], 1, 'Cuando fuente y observador se mueven relativamente, cambia la frecuencia observada.'],
      ['Si una fuente sonora se acerca al observador, la frecuencia percibida…', ['Disminuye', 'Aumenta', 'No cambia', 'Se vuelve negativa'], 1, 'Las ondas llegan más comprimidas y aumenta la frecuencia aparente.'],
      ['La intensidad de una onda está relacionada con…', ['El cuadrado de la amplitud', 'La raíz de la frecuencia', 'La masa del observador', 'La carga del medio'], 0, 'Mayor amplitud implica mayor energía transportada y, por tanto, mayor intensidad.'],
      ['La fase de dos puntos separados una longitud de onda completa es…', ['Opuesta', 'Igual', 'Indefinida', 'Nula siempre'], 1, 'Puntos separados por λ están en el mismo estado de oscilación.'],
      ['Las ondas electromagnéticas pueden propagarse en…', ['Solo sólidos', 'Solo líquidos', 'El vacío', 'Solo aire húmedo'], 2, 'No necesitan medio material para transmitirse.'],
      ['En un oscilador ideal, el periodo depende de…', ['Las condiciones del sistema y no de la amplitud pequeña idealizada', 'La masa del observador', 'La energía térmica ambiental solamente', 'La carga del planeta'], 0, 'En muchos modelos ideales de MAS, como resorte lineal o péndulo pequeño, el periodo depende de parámetros del sistema.']]
  },
  {
    id: 'D',
    title: 'Topic D - Fields',
    description:
      'Incluye campos gravitatorios, campos eléctricos y magnéticos, movimiento en campos electromagnéticos e inducción.',
    questions: [
      ['Un campo se define como una región del espacio donde una partícula experimenta…', ['Solo temperatura', 'Una fuerza o influencia física', 'Únicamente luz visible', 'Masa nula'], 1, 'Un campo asigna una magnitud física a cada punto y puede producir fuerzas sobre partículas adecuadas.'],
      ['La intensidad del campo gravitatorio cerca de la Tierra se mide en…', ['N/kg', 'C/s', 'Ω', 'Wb'], 0, 'g puede expresarse como fuerza por unidad de masa, es decir N/kg.'],
      ['La fuerza gravitatoria entre dos masas siempre es…', ['Repulsiva', 'Atractiva', 'Nula', 'Perpendicular al radio'], 1, 'La gravedad entre masas positivas es siempre atractiva.'],
      ['La energía potencial gravitatoria disminuye cuando un objeto…', ['Se eleva', 'Cae hacia la Tierra', 'Aumenta su carga', 'Entra en un circuito'], 1, 'Al descender en un campo gravitatorio, la energía potencial se reduce.'],
      ['La intensidad del campo eléctrico se define como…', ['Trabajo por tiempo', 'Fuerza por unidad de carga', 'Carga por unidad de masa', 'Potencia por área'], 1, 'E = F/q describe el efecto del campo sobre una carga de prueba positiva.'],
      ['Las líneas de campo eléctrico salen de…', ['Las cargas negativas', 'Las cargas positivas', 'Los neutrones', 'Los resistores'], 1, 'Por convención, parten de cargas positivas y terminan en negativas.'],
      ['La diferencia de potencial se mide en…', ['Tesla', 'Voltios', 'Amperios', 'Henrios'], 1, 'El voltaje es energía por unidad de carga.'],
      ['Un campo magnético ejerce fuerza sobre una carga en movimiento cuando…', ['Está totalmente en reposo', 'Se mueve con componente perpendicular al campo', 'No tiene masa', 'Está fuera del universo'], 1, 'La fuerza magnética depende de qvB y del ángulo entre v y B.'],
      ['La unidad SI del campo magnético es…', ['Tesla', 'Newton', 'Joule', 'Pascal'], 0, 'El campo magnético B se mide en teslas (T).'],
      ['Una partícula cargada que entra perpendicularmente a un campo magnético uniforme sigue una trayectoria…', ['Rectilínea', 'Circular', 'Parabólica por gravedad exclusivamente', 'Aleatoria'], 1, 'La fuerza magnética actúa como fuerza centrípeta si es perpendicular a la velocidad.'],
      ['La regla de la mano derecha se usa para determinar…', ['La densidad del material', 'La dirección de la fuerza magnética', 'La temperatura del conductor', 'La masa del electrón'], 1, 'Relaciona dirección de corriente o velocidad con la del campo y la fuerza.'],
      ['La inducción electromagnética ocurre cuando cambia…', ['La masa del conductor', 'El flujo magnético', 'La constante gravitatoria', 'La longitud de onda del sonido'], 1, 'Un cambio en el flujo magnético a través de un circuito induce una fem.'],
      ['La ley de Faraday relaciona la fem inducida con…', ['La masa y la aceleración', 'La rapidez de cambio del flujo magnético', 'La densidad del aire', 'La energía nuclear'], 1, 'Cuanto más rápido cambia el flujo, mayor es la fem inducida.'],
      ['La ley de Lenz indica que la corriente inducida…', ['Favorece el cambio de flujo', 'Se opone al cambio que la produce', 'Siempre es cero', 'No depende del campo'], 1, 'El sentido inducido contrarresta la variación del flujo magnético.'],
      ['Las superficies equipotenciales son siempre…', ['Paralelas a las líneas de campo', 'Perpendiculares a las líneas de campo', 'Curvas sin relación', 'Campos magnéticos'], 1, 'El campo apunta en la dirección de mayor descenso del potencial, perpendicular a las equipotenciales.'],
      ['La fuerza eléctrica entre dos cargas puntuales sigue la ley de…', ['Snell', 'Coulomb', 'Hooke', 'Kepler'], 1, 'La ley de Coulomb describe cómo varía la fuerza con la carga y la distancia.'],
      ['Si duplicas la distancia entre dos cargas puntuales, la fuerza eléctrica se hace…', ['Cuatro veces mayor', 'La mitad', 'La cuarta parte', 'Igual'], 2, 'La fuerza es inversamente proporcional al cuadrado de la distancia.'],
      ['Un electrón en un campo eléctrico uniforme experimenta una fuerza…', ['En la misma dirección del campo', 'En dirección opuesta al campo', 'Perpendicular al campo', 'Nula siempre'], 1, 'Como su carga es negativa, la fuerza va en sentido contrario al campo eléctrico.'],
      ['En un ciclotrón, las partículas cargadas se aceleran usando…', ['Solo gravedad', 'Campo eléctrico alterno y campo magnético', 'Solo presión', 'Ondas sonoras'], 1, 'El campo magnético curva la trayectoria y el eléctrico aumenta la energía cinética.'],
      ['El potencial gravitatorio se interpreta como…', ['Fuerza por unidad de carga', 'Energía potencial por unidad de masa', 'Masa por unidad de volumen', 'Temperatura por partícula'], 1, 'Describe cuánta energía potencial gravitatoria corresponde a cada kilogramo.']]
  },
  {
    id: 'E',
    title: 'Topic E - Nuclear and quantum physics',
    description:
      'Incluye estructura atómica, física cuántica, desintegración radiactiva, fisión, fusión y estrellas.',
    questions: [
      ['El número atómico de un elemento corresponde al número de…', ['Neutrones', 'Protones', 'Nucleones totales', 'Electrones excitados'], 1, 'El número atómico Z identifica el elemento por su cantidad de protones.'],
      ['Los isótopos de un elemento tienen igual número de…', ['Neutrones', 'Protones', 'Niveles de energía', 'Fotones'], 1, 'Los isótopos conservan Z, pero varían en el número de neutrones.'],
      ['La radiación alfa está formada por…', ['Electrones', 'Fotones gamma', 'Núcleos de helio', 'Neutrones aislados'], 2, 'Una partícula alfa contiene 2 protones y 2 neutrones.'],
      ['La radiación beta menos corresponde a la emisión de…', ['Un positrón', 'Un electrón', 'Un núcleo de helio', 'Un fotón visible'], 1, 'En β− un neutrón se transforma en protón y emite un electrón y un antineutrino.'],
      ['La radiación gamma es…', ['Partículas con masa elevada', 'Ondas electromagnéticas de alta energía', 'Protones acelerados', 'Átomos ionizados'], 1, 'Los rayos gamma son fotones muy energéticos.'],
      ['La vida media de una muestra radiactiva es el tiempo necesario para que…', ['Toda la muestra desaparezca', 'La actividad se duplique', 'Se desintegre la mitad de los núcleos', 'Cambie la masa total a cero'], 2, 'La vida media es el intervalo en que el número de núcleos no desintegrados se reduce al 50 %.'],
      ['La desintegración radiactiva es un proceso…', ['Determinista para cada núcleo', 'Aleatorio a nivel individual', 'Controlado por temperatura ambiente', 'Imposible en vacío'], 1, 'No se puede predecir cuándo decaerá un núcleo concreto, solo la probabilidad global.'],
      ['El modelo cuántico propone que la energía de los electrones en el átomo está…', ['Continuamente distribuida', 'Cuantizada en niveles', 'Fijada por gravedad', 'Igual para todos'], 1, 'Los electrones ocupan niveles energéticos discretos.'],
      ['Cuando un electrón cae a un nivel inferior, el átomo…', ['Absorbe un fotón', 'Emite un fotón', 'Pierde protones', 'Se convierte en plasma'], 1, 'La diferencia de energía se libera en forma de fotón.'],
      ['El efecto fotoeléctrico demuestra que la luz…', ['Solo es una onda continua', 'Puede comportarse como cuantos llamados fotones', 'No transporta energía', 'Tiene masa en reposo'], 1, 'La emisión electrónica depende de la frecuencia, lo que apoya la naturaleza cuántica de la luz.'],
      ['La ecuación E = mc² expresa…', ['La dilatación temporal', 'La equivalencia masa-energía', 'La ley de Coulomb', 'La conservación del momento angular'], 1, 'Una pequeña cantidad de masa puede equivaler a una gran cantidad de energía.'],
      ['La fisión nuclear consiste en…', ['Unir núcleos ligeros', 'Dividir un núcleo pesado en núcleos menores', 'Emitir solo luz visible', 'Capturar electrones externos'], 1, 'En la fisión, núcleos pesados como U-235 se rompen liberando energía.'],
      ['Una reacción en cadena de fisión se mantiene gracias a…', ['Campos gravitatorios fuertes', 'Neutrones emitidos que provocan nuevas fisiones', 'Fotones infrarrojos', 'Bajas temperaturas extremas'], 1, 'Los neutrones liberados pueden chocar con otros núcleos fisionables y continuar el proceso.'],
      ['La fusión nuclear ocurre cuando…', ['Dos núcleos ligeros se unen', 'Un átomo pierde electrones', 'Se enfría un metal', 'Un campo magnético desaparece'], 0, 'La fusión combina núcleos ligeros para formar uno más pesado y liberar energía.'],
      ['Las estrellas producen la mayor parte de su energía por…', ['Fisión del hierro', 'Fusión nuclear', 'Conducción térmica pura', 'Desintegración beta continua'], 1, 'En el interior estelar, la presión y temperatura permiten reacciones de fusión.'],
      ['La energía de enlace nuclear está relacionada con…', ['La estabilidad del núcleo', 'La velocidad de la luz en aire', 'La corriente eléctrica', 'La presión atmosférica'], 0, 'Cuanta más energía de enlace por nucleón, más estable suele ser el núcleo.'],
      ['Un espectro de líneas atómicas aparece porque…', ['Los electrones emiten cualquier energía continua', 'Solo se permiten transiciones entre niveles discretos', 'La masa del átomo cambia con el color', 'Todos los núcleos son inestables'], 1, 'Cada línea corresponde a una diferencia de energía específica entre niveles.'],
      ['La ionización de un átomo significa…', ['Fusionar su núcleo', 'Arrancarle o añadirle electrones', 'Partirlo en dos núcleos iguales', 'Reducir su masa a cero'], 1, 'Ionizar implica alterar el número de electrones del átomo.'],
      ['En una central nuclear, las barras de control sirven para…', ['Aumentar el número de neutrones libres', 'Absorber neutrones y regular la reacción', 'Generar luz ultravioleta', 'Acelerar electrones'], 1, 'Materiales como el boro absorben neutrones y controlan la tasa de fisión.'],
      ['La radiación ionizante es peligrosa porque puede…', ['Aumentar la longitud de onda del sonido', 'Dañar células y ADN al ionizar átomos', 'Congelar instantáneamente el aire', 'Anular la gravedad'], 1, 'Su alta energía puede extraer electrones de átomos biológicos y producir daño molecular.']]
  }
].map((topic) => ({
  ...topic,
  questions: topic.questions.map(([prompt, options, answer, explanation], index) => ({
    prompt,
    options,
    answer,
    explanation,
    number: index + 1
  }))
}));

const topicsContainer = document.getElementById('topics-container');
const questionTemplate = document.getElementById('question-template');
const totalQuestionsEl = document.getElementById('total-questions');
const correctAnswersEl = document.getElementById('correct-answers');
const answeredQuestionsEl = document.getElementById('answered-questions');

let answeredCount = 0;
let correctCount = 0;

const totalQuestions = topics.reduce((sum, topic) => sum + topic.questions.length, 0);
totalQuestionsEl.textContent = totalQuestions;
answeredQuestionsEl.textContent = `0 / ${totalQuestions}`;

function updateGlobalStats() {
  correctAnswersEl.textContent = correctCount;
  answeredQuestionsEl.textContent = `${answeredCount} / ${totalQuestions}`;
}

function updateTopicProgress(section, topic) {
  const progress = section.querySelector('.topic-section__progress');
  const solved = topic.questions.filter((question) => question.answered).length;
  progress.textContent = `${solved} / ${topic.questions.length}`;
}

function handleCheckAnswer({ card, question, radios, feedback, button, topic, section }) {
  const selected = [...radios].find((radio) => radio.checked);

  if (!selected || question.answered) {
    return;
  }

  const selectedIndex = Number(selected.value);
  const isCorrect = selectedIndex === question.answer;
  question.answered = true;
  answeredCount += 1;

  if (isCorrect) {
    correctCount += 1;
    card.classList.add('correct');
    feedback.innerHTML = `<strong>¡Correcto!</strong><br>${question.explanation}`;
  } else {
    card.classList.add('incorrect');
    feedback.innerHTML = `<strong>Incorrecto.</strong> La respuesta correcta es <em>${question.options[question.answer]}</em>.<br>${question.explanation}`;
  }

  radios.forEach((radio) => {
    radio.disabled = true;
  });
  button.disabled = true;

  updateGlobalStats();
  updateTopicProgress(section, topic);
}

function renderTopics() {
  topics.forEach((topic) => {
    const section = document.createElement('section');
    section.className = 'topic-section';
    section.innerHTML = `
      <div class="topic-section__header">
        <div>
          <h2 class="topic-section__title">${topic.title}</h2>
          <p class="topic-section__description">${topic.description}</p>
        </div>
        <div class="topic-section__progress">0 / ${topic.questions.length}</div>
      </div>
      <div class="topic-grid"></div>
    `;

    const grid = section.querySelector('.topic-grid');

    topic.questions.forEach((question) => {
      const fragment = questionTemplate.content.cloneNode(true);
      const card = fragment.querySelector('.question-card');
      const tag = fragment.querySelector('.question-card__tag');
      const number = fragment.querySelector('.question-card__number');
      const prompt = fragment.querySelector('.question-card__prompt');
      const options = fragment.querySelector('.question-card__options');
      const feedback = fragment.querySelector('.question-card__feedback');
      const button = fragment.querySelector('.question-card__button');

      tag.textContent = topic.id;
      number.textContent = `Pregunta ${question.number}`;
      prompt.textContent = question.prompt;

      question.options.forEach((choice, index) => {
        const optionLabel = document.createElement('label');
        optionLabel.className = 'option';
        optionLabel.innerHTML = `
          <input type="radio" name="${topic.id}-${question.number}" value="${index}" />
          <span>${choice}</span>
        `;
        options.appendChild(optionLabel);
      });

      const radios = options.querySelectorAll('input[type="radio"]');

      button.addEventListener('click', () =>
        handleCheckAnswer({ card, question, radios, feedback, button, topic, section })
      );

      grid.appendChild(fragment);
    });

    topicsContainer.appendChild(section);
  });
}

renderTopics();
