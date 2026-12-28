export type Locale = 'en' | 'es';

type Copy = {
    slug: string;
    title: string;
    description: string;
    alt: string;
    sections: [heading: string, text: string][];
};

type EditorialPage = {
    id: string;
    kind: 'services' | 'guides';
    image: string;
    profile: string;
} & Record<Locale, Copy>;

export const locales: Locale[] = ['en', 'es'];

export const editorialPages: EditorialPage[] = [
    {
        "id": "haircuts",
        "kind": "services",
        "image": "/fade.png",
        "profile": "chicho",
        "en": {
            "slug": "haircuts-and-fades",
            "title": "Haircuts and Fades in Trenton, NJ",
            "description": "Book a classic haircut, taper or skin fade at Chicho Barbershop in Trenton. Compare fade styles and find out how to maintain your cut.",
            "alt": "Blended fade with a clean outline",
            "sections": [
                [
                    "Choose the fade that fits your style",
                    "A low fade keeps the blend close to the ears and neckline. A mid fade starts higher on the sides and creates more contrast. A high fade leaves less length on the sides. A taper keeps more of the sides intact and focuses on the temples and neckline."
                ],
                [
                    "What should I ask for at my appointment?",
                    "Bring a photo that shows the sides and, if possible, the back. Tell your barber how much length you want on top, where the blend should start and how short you want the sides. Ask for a skin fade if you want the shortest part blended down to the skin."
                ],
                [
                    "How do I keep the cut looking sharp?",
                    "Watch how quickly the outline around your ears and neckline grows in. Short fades show that change sooner than longer cuts. If you use styling product, start with a small amount and ask your barber how to shape the top with the routine you already use."
                ]
            ]
        },
        "es": {
            "slug": "cortes-y-fades",
            "title": "Cortes de cabello y fades en Trenton, NJ",
            "description": "Reserva un corte clásico, taper o fade al ras en Chicho Barbershop. Compara estilos y aprende a mantener tu corte.",
            "alt": "Corte fade con un degradado limpio",
            "sections": [
                [
                    "Elige el degradado que va con tu estilo",
                    "Un fade bajo mantiene la transición cerca de las orejas y la nuca. Un fade medio empieza más arriba y da más contraste. Un fade alto deja menos largo a los lados. El taper conserva más cabello en los laterales y se concentra en las patillas y la nuca."
                ],
                [
                    "¿Qué le pido a mi barbero?",
                    "Lleva una foto de los lados y, si puedes, de la parte de atrás. Indica cuánto quieres dejar arriba, dónde quieres que empiece el degradado y qué tan cortos prefieres los lados. Pide un skin fade si quieres que la parte más corta llegue hasta la piel."
                ],
                [
                    "¿Cómo mantengo el corte?",
                    "Fíjate en cuándo empieza a perderse el contorno de las orejas y la nuca. El crecimiento se ve antes en un fade corto. Si usas producto, empieza con poca cantidad y pregunta cómo peinar la parte de arriba con tu rutina habitual."
                ]
            ]
        }
    },
    {
        "id": "beard",
        "kind": "services",
        "image": "/beard.png",
        "profile": "jesus",
        "en": {
            "slug": "beard-trims-and-shaves",
            "title": "Beard Trims and Hot Towel Shaves in Trenton, NJ",
            "description": "Book a beard trim, a haircut with beard shaping or a hot towel shave at Chicho Barbershop in Trenton, NJ.",
            "alt": "Groomed beard and haircut with a defined outline",
            "sections": [
                [
                    "Beard shaping and clean edges",
                    "A beard trim can even out length and define the cheek and neck lines. If you’re growing the beard out, ask to keep the length and tidy the outline. For a shorter style, tell your barber how much fullness you want to keep around the chin and jaw."
                ],
                [
                    "Haircut and beard or hot towel shave",
                    "Book the haircut and beard service if you want the sideburns and facial hair blended into the cut. If you’re after a clean shave, ask about the hot towel shave when you book."
                ],
                [
                    "How do I keep the shape between visits?",
                    "Comb the beard in the direction it grows so you can see the shape your barber left. If you clean up stray hairs, work outside the existing outline and leave the neckline in place until your next trim."
                ]
            ]
        },
        "es": {
            "slug": "barba-y-afeitado",
            "title": "Arreglo de barba y afeitado con toalla caliente en Trenton, NJ",
            "description": "Reserva arreglo de barba, corte con perfilado o afeitado con toalla caliente en Chicho Barbershop.",
            "alt": "Barba perfilada y corte con contornos definidos",
            "sections": [
                [
                    "Dale forma a la barba",
                    "El perfilado ayuda a emparejar el largo y definir las líneas de las mejillas y el cuello. Si la estás dejando crecer, pide conservar el largo y limpiar el contorno. Si quieres llevarla corta, indica cuánto volumen prefieres en el mentón y la mandíbula."
                ],
                [
                    "Corte con barba o afeitado con toalla",
                    "Reserva corte y barba si quieres unir las patillas con el corte. Si prefieres un afeitado al ras, consulta por el servicio con toalla caliente al reservar."
                ],
                [
                    "¿Cómo cuido el contorno entre citas?",
                    "Peina la barba en la dirección en que crece para ver la forma que dejó el barbero. Si quitas algún pelo suelto, hazlo fuera del contorno y conserva la línea del cuello hasta el próximo arreglo."
                ]
            ]
        }
    },
    {
        "id": "braids",
        "kind": "services",
        "image": "/team/maria-work/braids 1.jpeg",
        "profile": "maria",
        "en": {
            "slug": "braids",
            "title": "Braids and Cornrows in Trenton, NJ",
            "description": "Explore cornrows, box braids and feed-in braid styles with María at Chicho Barbershop. See her work and book directly.",
            "alt": "Braiding work by María at Chicho Barbershop",
            "sections": [
                [
                    "Pick a braid style with María",
                    "Cornrows sit close to the scalp and can follow straight rows or a design. Box braids are braided in separate sections and give you more ways to wear the finished style. Feed-in braids add extension hair gradually for a different shape and finish."
                ],
                [
                    "What should I confirm before booking?",
                    "Share a reference photo and tell María what length and size you want. Ask whether the style needs added hair, whether you should bring it and how she wants your hair prepared. Ask about timing and cost once you’ve agreed on the design."
                ],
                [
                    "How do I care for braids at home?",
                    "Minimize friction while sleeping with a satin scarf or bonnet. Keep your scalp clean and follow the care instructions for your style. If a braid feels uncomfortably tight, contact your braider and ask about an adjustment."
                ]
            ]
        },
        "es": {
            "slug": "trenzas",
            "title": "Trenzas pegadas y box braids en Trenton, NJ",
            "description": "Conoce los estilos de trenzas de María en Chicho Barbershop, mira su trabajo y reserva directamente con ella.",
            "alt": "Trabajo de trenzas de María en Chicho Barbershop",
            "sections": [
                [
                    "Elige un estilo con María",
                    "Las trenzas pegadas siguen el cuero cabelludo y pueden ir en filas rectas o formar un diseño. Las box braids se hacen en secciones individuales y permiten cambiar de peinado. En las feed-in se añade cabello poco a poco para dar forma al peinado."
                ],
                [
                    "¿Qué debo confirmar antes de reservar?",
                    "Comparte una foto y di qué largo y grosor quieres. Pregunta si necesitas extensiones, si debes llevarlas y cómo preparar tu cabello. Cuando decidan el diseño, confirma cuánto tiempo tomará y el precio."
                ],
                [
                    "¿Cómo cuido las trenzas en casa?",
                    "Usa un pañuelo o gorro de satén para reducir el roce al dormir. Mantén limpio el cuero cabelludo y sigue las indicaciones para tu peinado. Si una trenza tira demasiado o resulta incómoda, pregunta por un ajuste."
                ]
            ]
        }
    },
    {
        "id": "nails",
        "kind": "services",
        "image": "/team/gabi-work/nails 1.jpeg",
        "profile": "gabi",
        "en": {
            "slug": "manicures-and-nail-art",
            "title": "Manicures, Pedicures and Nail Art in Trenton, NJ",
            "description": "See nail designs by Gaby at C&G Nails Studio inside Chicho Barbershop and book a manicure, pedicure or nail art appointment.",
            "alt": "Nail art by Gaby at C&G Nails Studio",
            "sections": [
                [
                    "Manicures, pedicures and custom nail art",
                    "Gaby offers manicures, pedicures and nail designs at C&G Nails Studio inside Chicho Barbershop. Bring a reference photo if you want a particular design, or share your preferred colors, shape and length when choosing the appointment."
                ],
                [
                    "Are you coming in with gel or acrylics?",
                    "Let Gaby know what you already have on your nails. Removing a previous product can change what needs to be booked. For detailed nail art, send the design ahead so you can confirm what can be done during your appointment."
                ],
                [
                    "How can I make the finish last?",
                    "Wear gloves for cleaning or chores that keep your hands in water. Use a tool to open cans or packages. If gel starts to lift, avoid peeling it off and ask about a repair or removal."
                ]
            ]
        },
        "es": {
            "slug": "manicure-pedicure-y-unas",
            "title": "Manicure, pedicure y diseño de uñas en Trenton, NJ",
            "description": "Mira los diseños de Gaby en C&G Nails Studio, dentro de Chicho Barbershop, y reserva manicure, pedicure o nail art.",
            "alt": "Diseño de uñas de Gaby en C&G Nails Studio",
            "sections": [
                [
                    "Manicure, pedicure y diseños personalizados",
                    "Gaby ofrece manicure, pedicure y diseños de uñas en C&G Nails Studio, dentro de Chicho Barbershop. Lleva una foto si buscas un diseño en particular o comparte los colores, el largo y la forma que prefieres al reservar."
                ],
                [
                    "¿Ya tienes gel o acrílico?",
                    "Dile a Gaby qué producto llevas puesto. Retirarlo puede cambiar el servicio que debes reservar. Si quieres un diseño detallado, envía la foto antes de la cita para confirmar qué se puede hacer en ese tiempo."
                ],
                [
                    "¿Cómo hago que el acabado dure más?",
                    "Usa guantes para limpiar o hacer tareas que mantienen las manos en agua. Abre latas y paquetes con una herramienta. Si el gel se empieza a levantar, evita arrancarlo y consulta por una reparación o un retiro."
                ]
            ]
        }
    },
    {
        "id": "fade-guide",
        "kind": "guides",
        "image": "/fade.png",
        "profile": "chicho",
        "en": {
            "slug": "how-often-to-refresh-a-fade",
            "title": "How Often Should You Refresh a Fade?",
            "description": "Learn how to tell when a fade needs a touch-up and how to keep the neckline and top looking tidy between barber visits.",
            "alt": "Short fade showing the transition above the ear",
            "sections": [
                [
                    "Check the outline before booking by the calendar",
                    "Refresh a fade when the outline around the ears and neck or the short area of the blend has grown past the look you want. If you like a crisp skin fade, start checking it after about a week. If you prefer a softer finish, try waiting longer and see how the cut grows out."
                ],
                [
                    "When does a fade grow out visibly?",
                    "A skin fade goes from bare skin to longer hair, so stubble changes the look quickly. A low fade or taper leaves more length on parts of the sides and can look softer as it grows. Hair color, density and growth patterns can all change how visible the transition is."
                ],
                [
                    "What can you do between cuts?",
                    "Comb or brush the sides in their usual direction before deciding whether the outline needs work. Style the top with a small amount of product so the haircut keeps its intended shape. Leave the blend itself to the barber, since trimming across it can create a hard line."
                ],
                [
                    "Tell your barber how long you want it to last",
                    "If you’d like to go longer between appointments, say so before the cut. Ask about a low fade, taper or a little more length at the shortest point. Bring a photo of your haircut when you liked it most, including if that was a few days after the appointment."
                ]
            ]
        },
        "es": {
            "slug": "cada-cuanto-retocar-un-fade",
            "title": "¿Cada cuánto conviene retocar un fade?",
            "description": "Aprende a reconocer cuándo un fade necesita retoque y cómo cuidar el contorno y la parte de arriba entre citas.",
            "alt": "Fade corto con el degradado visible sobre la oreja",
            "sections": [
                [
                    "Fíjate en el contorno para decidir cuándo volver",
                    "Retoca el fade cuando el crecimiento en las orejas, la nuca o la parte corta del degradado le quite la forma que te gusta. Si llevas un skin fade bien marcado, puedes empezar a revisarlo al cabo de una semana. Si te gusta un acabado más suave, espera un poco más y fíjate en cómo crece."
                ],
                [
                    "¿Cuándo se nota más el crecimiento?",
                    "En un skin fade, el degradado empieza al ras, así que el pelo nuevo cambia el aspecto rápido. Un fade bajo o un taper deja más largo en parte de los laterales y puede crecer con una transición más suave. El color, la densidad y la dirección en que crece tu cabello también influyen."
                ],
                [
                    "¿Qué puedes hacer entre cortes?",
                    "Peina los lados en su dirección habitual antes de decidir si el contorno necesita un retoque. Usa poca cantidad de producto arriba para recuperar la forma. Deja el degradado en manos del barbero, porque pasar la máquina por esa zona puede dejar una línea marcada."
                ],
                [
                    "Explica cuánto quieres esperar entre visitas",
                    "Si quieres espaciar las citas, dilo antes de empezar. Pregunta por un fade bajo, un taper o un poco más de largo en el punto más corto. Lleva una foto de cómo más te gustó el corte, incluso si fue varios días después de la cita."
                ]
            ]
        }
    }
];

const sections = {
    en: { services: 'services', guides: 'guides' },
    es: { services: 'servicios', guides: 'guias' },
};

export const fadeGuide = editorialPages.find(({ id }) => id === 'fade-guide')!;

export function editorialPath(page: EditorialPage, locale: Locale) {
    return '/' + locale + '/' + sections[locale][page.kind] + '/' + page[locale].slug;
}

export function editorialPaths() {
    return locales.flatMap((locale) => editorialPages.map((page) => ({
        locale,
        section: sections[locale][page.kind],
        slug: page[locale].slug,
    })));
}

export function findEditorialPage(locale: Locale, section: string, slug: string) {
    return editorialPages.find((page) => sections[locale][page.kind] === section && page[locale].slug === slug);
}
