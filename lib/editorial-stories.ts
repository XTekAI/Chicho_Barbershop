import type { Locale } from './editorial';

type Section = [heading: string, body: string];
type StoryCopy = {
    label: string;
    intro: string;
    comparison: string;
    context: string;
    captions: Section[];
    advice: Section;
    careHeading: string;
    care: Section[];
};

type Story = {
    hero: string;
    position?: string;
    photos: string[];
    sources: { title: string; href: string }[];
} & Record<Locale, StoryCopy>;

const hairCare = {
    title: 'American Academy of Dermatology · Healthy hair',
    href: 'https://www.aad.org/public/everyday-care/hair-scalp-care/hair/healthy-hair-tips',
};
const fadeReference = {
    title: 'American Barber Institute · Types of fades',
    href: 'https://www.abi.edu/blog/types-of-fades-every-barber-student-learns',
};

export const stories: Record<string, Story> = {
    haircuts: {
        hero: '/haircut.png',
        position: '62% 50%',
        photos: ['/editorial/fade-low.webp', '/editorial/fade-mid.webp', '/editorial/fade-high.webp'],
        sources: [fadeReference, hairCare],
        en: {
            label: 'The cut',
            intro: 'You sit down with a reference photo. Your barber asks how high you want the fade. Here’s how to answer, and how to keep the cut looking good once you’re home.',
            comparison: 'Where does the fade start?',
            context: 'A fade blends shorter hair into longer hair on the sides and back. Low, mid and high describe how far up the blend sits. “Skin” describes how short it gets at the bottom.',
            captions: [
                ['Low fade', 'The blend hugs the ear and curves into the nape. More length stays on the sides.'],
                ['Mid fade', 'The blend rises toward the temple. The difference between the top and sides is easier to see.'],
                ['High fade', 'The blend reaches well above the ear, near the upper sides. It creates the strongest contrast.'],
            ],
            advice: ['What to say in the chair', '“Low fade, leave a little shadow at the bottom and keep enough length on top to wear it loose.” If you want to keep more bulk around the ears, ask about a taper at the sideburns and neckline.'],
            careHeading: 'Keep the cut working at home',
            care: [
                ['Wash the scalp. Condition the length.', 'Work shampoo into the scalp where oil and styling product collect. After rinsing, put conditioner on the lengths and ends. Wash according to how oily your scalp gets and how your hair feels.'],
                ['Style with less product first', 'Start with a small amount, work it between your hands and spread it through the top. If the hair looks flat or greasy midway through the day, try using less next time.'],
                ['Check the neckline before you book', 'Take a side photo in daylight after the cut. Compare it when the edge around the ears or neck starts to soften. Your next visit depends on how sharp you want that outline to stay.'],
            ],
        },
        es: {
            label: 'El corte',
            intro: 'Llegas con una foto. Tu barbero te pregunta qué tan alto quieres el fade. Aquí tienes cómo responder y cómo cuidar el corte cuando llegues a casa.',
            comparison: '¿Dónde empieza el fade?',
            context: 'Un fade une el cabello corto con el largo en los lados y la nuca. Bajo, medio y alto indican hasta dónde sube el degradado. “Skin” indica que la parte más corta llega a la piel.',
            captions: [
                ['Fade bajo', 'El degradado pasa cerca de la oreja y baja hacia la nuca. Conserva más largo en los lados.'],
                ['Fade medio', 'La transición sube hacia la sien. Se nota más el contraste entre la parte de arriba y los lados.'],
                ['Fade alto', 'La transición queda bien por encima de la oreja, cerca de la parte alta de los lados. Es el de mayor contraste.'],
            ],
            advice: ['Qué pedir en la silla', '“Quiero un fade bajo, con un poco de sombra abajo y suficiente largo arriba para llevarlo suelto”. Si quieres conservar volumen alrededor de las orejas, pregunta por un taper en las patillas y la nuca.'],
            careHeading: 'Cuida tu corte en casa',
            care: [
                ['Lava el cuero cabelludo y acondiciona el largo', 'Aplica el champú en el cuero cabelludo, donde se acumulan grasa y residuos. Después de enjuagar, pon el acondicionador en el largo y las puntas. Ajusta el lavado según cómo se vea y se sienta tu cabello.'],
                ['Empieza con poco producto', 'Pon un poco en las manos, frótalas y distribúyelo por la parte de arriba. Si tu pelo pierde volumen o se ve grasoso durante el día, prueba con menos la próxima vez.'],
                ['Mira la nuca antes de reservar', 'Toma una foto lateral con luz de día al salir. Compárala cuando se suavice el contorno de las orejas o la nuca. El momento de volver depende de qué tan definido quieres mantenerlo.'],
            ],
        },
    },
    beard: {
        hero: '/beard.png',
        position: '56% 50%',
        photos: ['/beard.png', '/shave.png'],
        sources: [{ title: 'American Academy of Dermatology · Beard care', href: 'https://www.aad.org/public/everyday-care/skin-care-secrets/face/healthy-beard' }],
        en: {
            label: 'The beard',
            intro: 'A beard can look messy without needing to come off. Start by deciding what you want to keep, then choose how clean to go at the cheeks and neck.',
            comparison: 'Keep the shape or start clean?',
            context: 'A trim works with the beard you already have. A hot towel shave is the choice when you want a clean finish.',
            captions: [['Beard trim', 'Keep the length at the chin, clean up the cheeks and decide how the sideburns should meet your cut.'], ['Hot towel shave', 'If you want a clean face, mention any areas that tend to feel sensitive when you shave.']],
            advice: ['Say what you’re growing out', 'If your goal is a fuller beard, say so before the trim. Point to the areas you want to keep and show where you would like the outline cleaned up.'],
            careHeading: 'From the chair to the bathroom mirror',
            care: [
                ['Clean the skin under the beard', 'Use a gentle face cleanser and rinse all the way through the beard. Pat dry rather than scrubbing with the towel.'],
                ['Comb it before reshaping it', 'Comb it in the direction it grows. That lets you see which hairs are actually out of line before touching the outline.'],
                ['Follow the grain on your neck', 'If you shave at home, soften the hair with water, use shaving cream and glide in the direction the hair grows.'],
            ],
        },
        es: {
            label: 'La barba',
            intro: 'Una barba puede verse desordenada sin que tengas que quitártela. Decide qué largo quieres guardar y qué tan marcadas quieres las mejillas y el cuello.',
            comparison: '¿Perfilar o afeitar al ras?',
            context: 'El perfilado trabaja con la barba que ya tienes. El afeitado con toalla caliente es una opción si quieres la cara al ras.',
            captions: [['Arreglo de barba', 'Mantén el largo del mentón, limpia las mejillas y decide cómo unir las patillas con tu corte.'], ['Afeitado con toalla caliente', 'Si quieres afeitarte al ras, avisa si alguna zona se irrita con facilidad al afeitarla.']],
            advice: ['Di qué parte estás dejando crecer', 'Si buscas una barba más poblada, dilo antes de empezar. Señala qué partes quieres conservar y dónde te gustaría que se limpie el contorno.'],
            careHeading: 'De la silla al espejo de casa',
            care: [
                ['Limpia la piel debajo de la barba', 'Usa un limpiador facial suave y enjuaga bien entre los pelos. Seca con toques de toalla, sin frotar.'],
                ['Peina antes de retocar', 'Peina en la dirección de crecimiento. Así verás cuáles pelos salen de la forma antes de tocar el contorno.'],
                ['Sigue la dirección del pelo en el cuello', 'Si te afeitas en casa, suaviza el pelo con agua, usa crema de afeitar y pasa la rasuradora en la dirección de crecimiento.'],
            ],
        },
    },
    braids: {
        hero: '/team/maria-work/braids 1.jpeg',
        position: 'center 42%',
        photos: ['/team/maria-work/braids 3.jpeg', '/team/maria-work/braids 6.jpeg', '/team/maria-work/braids 1.jpeg'],
        sources: [{ title: 'American Academy of Dermatology · Hairstyles and tension', href: 'https://www.aad.org/public/diseases/hair-loss/causes/hairstyles' }],
        en: {
            label: 'The braids',
            intro: 'The pattern starts with how the hair is parted. Look at María’s work from above and from the side, then bring in a reference for the look you want.',
            comparison: 'Read the pattern in María’s work',
            context: 'Cornrows follow the scalp in rows or curves. Box braids hang from separate sections. Feed-in describes how extension hair is added gradually as the braid is made.',
            captions: [['Curved rows', 'Curves around the crown change how the design reads from above.'], ['Clean center part', 'The center part gives this style a symmetrical shape.'], ['Details from the side', 'Accessories and the direction of the rows change the finished look.']],
            advice: ['Send the reference before your appointment', 'Show the front and back if you can. Confirm the size, length, extensions and how María wants your hair prepared. That gives her enough information to discuss time and cost.'],
            careHeading: 'Take care of the braids and your scalp',
            care: [
                ['Reduce rubbing at night', 'A satin scarf or bonnet can keep the braids from rubbing against the pillow as you sleep.'],
                ['Leave the roots comfortable', 'Your appointment should feel comfortable. If the style is pulling or painful, tell your braider and ask to loosen it.'],
                ['Check in about washing', 'Ask how to wash and dry your scalp with your braid style. Avoid piling on product to cover up buildup.'],
            ],
        },
        es: {
            label: 'Las trenzas',
            intro: 'El dibujo empieza al dividir el cabello. Mira el trabajo de María desde arriba y de lado, y trae una referencia del estilo que te gustaría llevar.',
            comparison: 'El diseño en el trabajo de María',
            context: 'Las trenzas pegadas siguen el cuero cabelludo en líneas o curvas. Las box braids cuelgan de secciones independientes. En las feed-in se añaden extensiones de forma gradual al trenzar.',
            captions: [['Líneas curvas', 'La dirección de las curvas en la coronilla cambia el diseño visto desde arriba.'], ['Raya central', 'La raya del centro organiza el peinado y le da simetría.'], ['Detalles de lado', 'Los accesorios y la dirección de las líneas cambian el acabado.']],
            advice: ['Envía la referencia antes de la cita', 'Muestra el frente y la parte de atrás si puedes. Confirma grosor, largo, extensiones y cómo María quiere que prepares el pelo. Con eso pueden hablar del tiempo y el precio.'],
            careHeading: 'Cuida las trenzas y el cuero cabelludo',
            care: [
                ['Reduce el roce al dormir', 'Un pañuelo o gorro de satén puede evitar que las trenzas se froten tanto contra la almohada.'],
                ['Deja las raíces cómodas', 'El peinado debe sentirse cómodo. Si tira o duele, díselo a tu trenzadora y pide que lo afloje.'],
                ['Pregunta cómo lavar tu peinado', 'Consulta cómo lavar y secar el cuero cabelludo con el estilo que elegiste. Evita acumular producto para disimular residuos.'],
            ],
        },
    },
    nails: {
        hero: '/team/gabi-work/nails 4.jpeg',
        position: 'center 55%',
        photos: ['/team/gabi-work/nails 1.jpeg', '/team/gabi-work/nails 4.jpeg', '/team/gabi-work/nails 8.jpeg'],
        sources: [{ title: 'American Academy of Dermatology · Gel manicures', href: 'https://www.aad.org/public/everyday-care/nail-care-secrets/basics/pedicures/gel-manicures' }],
        en: {
            label: 'Nail studio',
            intro: 'Start with how you use your hands every day. The right length and shape come first. Then pick the color or design you want to keep looking at.',
            comparison: 'Three finishes from Gaby’s portfolio',
            context: 'Gaby works at C&G Nails Studio inside Chicho Barbershop. Use these details as references when you book a manicure, pedicure or nail art appointment.',
            captions: [['Soft color', 'A sheer base and a bright tip give the length a little definition.'], ['Color and linework', 'The red and white details stand out against a clear base.'], ['Gloss with detail', 'A glossy pink finish with small accents keeps the shape visible.']],
            advice: ['Send what you want and what you have on now', 'Share the design you want and tell Gaby if you already have gel or acrylics. That helps her plan removal, shaping and time for the new design.'],
            careHeading: 'Make the finish last',
            care: [
                ['Use gloves for wet chores', 'Wear gloves for dishes or cleaning, and avoid using your nails to open cans or pry off labels.'],
                ['Moisturize after washing', 'Apply moisturizer to your hands and around your nails, especially if frequent handwashing leaves them dry.'],
                ['Book a proper removal', 'If gel starts lifting, avoid peeling or scraping it off. Ask about a repair or removal appointment.'],
            ],
        },
        es: {
            label: 'Estudio de uñas',
            intro: 'Piensa en cómo usas las manos todos los días. Elige primero el largo y la forma. Después viene el color o el diseño que te va a gustar seguir viendo.',
            comparison: 'Tres acabados del portafolio de Gaby',
            context: 'Gaby trabaja en C&G Nails Studio, dentro de Chicho Barbershop. Usa estos detalles como referencia para reservar tu manicure, pedicure o diseño.',
            captions: [['Color suave', 'Una base translúcida y una punta de color le dan definición al largo.'], ['Color y líneas', 'Los detalles rojos y blancos resaltan sobre la base transparente.'], ['Brillo con detalles', 'El rosa brillante y los acentos pequeños dejan que la forma se siga viendo.']],
            advice: ['Envía lo que quieres y lo que ya tienes puesto', 'Comparte el diseño y dile a Gaby si llevas gel o acrílico. Eso le permite planear el retiro, la forma y el tiempo para el nuevo diseño.'],
            careHeading: 'Haz que el acabado dure más',
            care: [
                ['Usa guantes para limpiar', 'Usa guantes al lavar platos o limpiar. Evita abrir latas o despegar etiquetas con las uñas.'],
                ['Hidrata después de lavar las manos', 'Aplica crema en las manos y alrededor de las uñas, sobre todo si el lavado frecuente te reseca.'],
                ['Reserva un retiro adecuado', 'Si el gel se levanta, evita arrancarlo o rasparlo. Pregunta por una cita de reparación o retiro.'],
            ],
        },
    },
    'fade-guide': {
        hero: '/fade.png',
        position: 'center 57%',
        photos: [],
        sources: [fadeReference, hairCare],
        en: {
            label: 'The fade guide',
            intro: 'On day one, the line above the ear is easy to spot. A few days later it gets softer. The best time to go back depends on which of those looks you prefer.',
            comparison: 'What to look for as it grows',
            context: 'Start checking after about a week if you like a very crisp skin fade. A low fade or taper often softens more gradually. Use these cues as a guide instead of booking only by the calendar.',
            captions: [['Just after the cut', 'Take a side photo in daylight so you have a reference for the outline you liked.'], ['As the sides soften', 'Look around the ear and nape first. Short stubble changes a skin fade sooner than a taper.'], ['Time for a touch-up', 'Book when the outline or contrast no longer reads the way you want it to. Bring your side photo.']],
            advice: ['If you want more time between cuts', 'Tell your barber how the previous cut grew out. Ask about a lower blend, a taper or leaving a little length at the shortest point.'],
            careHeading: 'A simple hair routine between visits',
            care: [
                ['Wash where oil and product build up', 'Put the shampoo on the scalp. Condition the lengths and ends after rinsing. Let your hair texture and how oily it feels guide how often you wash.'],
                ['Dry with less friction and heat', 'Blot with a towel instead of rubbing. If you blow-dry, start on low heat and move the dryer around rather than holding it over one spot.'],
                ['Leave the blend itself alone', 'Comb the hair into place and use a little product on the top if needed. Running clippers across the fade can create a line your barber will have to blend out.'],
            ],
        },
        es: {
            label: 'Guía del fade',
            intro: 'El primer día se nota la línea encima de la oreja. Unos días después se ve más suave. El mejor momento de volver depende de con cuál de esos acabados te quedas.',
            comparison: 'Qué mirar a medida que crece',
            context: 'Si te gusta un skin fade bien definido, empieza a revisarlo al cabo de una semana. Un fade bajo o un taper suele suavizarse de forma más gradual. Mira estas señales en vez de reservar solo por calendario.',
            captions: [['Recién cortado', 'Tómate una foto de lado con luz de día para recordar el contorno que te gustó.'], ['Cuando se suaviza', 'Mira primero las orejas y la nuca. En un skin fade, el pelo nuevo se nota antes que en un taper.'], ['Hora de retocar', 'Reserva cuando el contorno o el contraste ya no se vea como prefieres. Lleva la foto de lado.']],
            advice: ['Si quieres espaciar las citas', 'Cuéntale al barbero cómo creció el último corte. Pregunta por un degradado más bajo, un taper o un poco más de largo en la parte corta.'],
            careHeading: 'Una rutina sencilla entre cortes',
            care: [
                ['Lava donde se acumula grasa y producto', 'Pon el champú en el cuero cabelludo. Después de enjuagar, acondiciona el largo y las puntas. Ajusta la frecuencia según tu textura y lo graso que se sienta el pelo.'],
                ['Seca con menos fricción y calor', 'Quita el exceso de agua con toques de toalla. Si usas secador, empieza con calor bajo y muévelo para evitar apuntar siempre al mismo sitio.'],
                ['Deja el degradado para el barbero', 'Peina el pelo y usa un poco de producto arriba si hace falta. Pasar la máquina por el degradado puede dejar una línea que habrá que volver a difuminar.'],
            ],
        },
    },
};
