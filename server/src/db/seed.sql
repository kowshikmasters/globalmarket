-- Seed products (20 across 4 categories: electronics, clothing, home, outdoor)
INSERT INTO products (name_en, name_es, description_en, description_es, price_usd, category, image_url) VALUES

-- Electronics (5)
(
  'Wireless Noise-Cancelling Headphones',
  'Auriculares Inalámbricos con Cancelación de Ruido',
  'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and foldable design for easy travel.',
  'Auriculares de diadema con cancelación activa de ruido, 30 horas de batería y diseño plegable ideal para viajar.',
  149.99, 'electronics', 'https://placehold.co/400x300?text=Headphones'
),
(
  'Portable Bluetooth Speaker',
  'Bocina Bluetooth Portátil',
  'Compact waterproof speaker with 360-degree sound, 12-hour playback, and a built-in carabiner for outdoor adventures.',
  'Bocina compacta resistente al agua con sonido envolvente, 12 horas de reproducción y mosquetón integrado para llevarla a todos lados.',
  59.99, 'electronics', 'https://placehold.co/400x300?text=Speaker'
),
(
  'Smart LED Desk Lamp',
  'Lámpara de Escritorio LED Inteligente',
  'Touch-controlled desk lamp with adjustable color temperature, USB-A charging port, and memory function that recalls your last settings.',
  'Lámpara de escritorio con control táctil, temperatura de color ajustable, puerto USB-A para cargar dispositivos y memoria que recuerda tu última configuración.',
  39.99, 'electronics', 'https://placehold.co/400x300?text=DeskLamp'
),
(
  'Mechanical Keyboard',
  'Teclado Mecánico',
  'Compact tenkeyless keyboard with tactile brown switches, per-key RGB lighting, and a detachable USB-C cable.',
  'Teclado compacto sin teclado numérico con switches café táctiles, iluminación RGB por tecla y cable USB-C desmontable.',
  89.99, 'electronics', 'https://placehold.co/400x300?text=Keyboard'
),
(
  'USB-C Hub 7-in-1',
  'Hub USB-C 7 en 1',
  'Expand your laptop with HDMI 4K, three USB-A ports, SD card reader, and 100W pass-through charging — all in one slim hub.',
  'Amplía las conexiones de tu laptop con HDMI 4K, tres puertos USB-A, lector de tarjetas SD y carga de paso de 100W, todo en un hub delgado.',
  49.99, 'electronics', 'https://placehold.co/400x300?text=USBHub'
),

-- Clothing (5)
(
  'Merino Wool Base Layer',
  'Camiseta Interior de Lana Merina',
  'Lightweight long-sleeve shirt crafted from 100% merino wool. Naturally odor-resistant and temperature-regulating for year-round comfort.',
  'Camiseta de manga larga hecha con 100% lana merina. Naturalmente resistente a los olores y reguladora de la temperatura para estar cómodo en cualquier época del año.',
  79.99, 'clothing', 'https://placehold.co/400x300?text=MerinoLayer'
),
(
  'Water-Resistant Softshell Jacket',
  'Chamarra Softshell Resistente al Agua',
  'Versatile three-season jacket with a DWR coating, two zippered hand pockets, and a packable hood — ready for whatever the weather brings.',
  'Chamarra versátil para tres estaciones con recubrimiento DWR, dos bolsillos con cierre y capucha guardable, lista para enfrentar cualquier clima.',
  129.99, 'clothing', 'https://placehold.co/400x300?text=SoftshellJacket'
),
(
  'Slim-Fit Chino Pants',
  'Pantalón Chino de Corte Slim',
  'Classic chinos in a modern slim cut, made from stretch-cotton twill. Comfortable enough for all day wear, polished enough for the office.',
  'Pantalón chino clásico en corte moderno slim, confeccionado en tela twill de algodón elástico. Tan cómodo para el día a día como presentable para la oficina.',
  59.99, 'clothing', 'https://placehold.co/400x300?text=ChinoPants'
),
(
  'Everyday Crew-Neck Sweatshirt',
  'Sudadera Cuello Redondo para el Día a Día',
  'Midweight French terry sweatshirt with a relaxed fit and ribbed cuffs. Garment-dyed for a lived-in look that only gets better with wear.',
  'Sudadera de tejido rizo francés de peso medio con corte holgado y puños acanalados. Teñida en prenda para un acabado natural que mejora con el uso.',
  44.99, 'clothing', 'https://placehold.co/400x300?text=Sweatshirt'
),
(
  'Lightweight Packable Rain Jacket',
  'Impermeable Ultraligero Plegable',
  'Featherlight rain jacket that stuffs into its own chest pocket. Fully seam-sealed and packable to the size of a water bottle.',
  'Impermeable ultraligero que se guarda en su propio bolsillo del pecho. Costuras selladas y plegable hasta el tamaño de una botella de agua.',
  89.99, 'clothing', 'https://placehold.co/400x300?text=RainJacket'
),

-- Home (5)
(
  'Ceramic Pour-Over Coffee Set',
  'Set de Café de Goteo en Cerámica',
  'Hand-thrown ceramic dripper and carafe set designed for a slow, intentional brew. Includes a stainless steel filter for a clean, rich cup.',
  'Set artesanal de gotero y jarra de cerámica pensado para preparar el café con calma. Incluye filtro de acero inoxidable para una taza limpia y con cuerpo.',
  64.99, 'home', 'https://placehold.co/400x300?text=PourOverSet'
),
(
  'Linen Duvet Cover Set',
  'Juego de Funda Nórdica de Lino',
  'Stonewashed linen duvet cover and two pillowcases. Breathable and temperature-regulating — cooler in summer, warmer in winter.',
  'Funda nórdica y dos fundas de almohada en lino lavado a la piedra. Transpirable y reguladora de la temperatura: fresca en verano y abrigadora en invierno.',
  119.99, 'home', 'https://placehold.co/400x300?text=LinenDuvet'
),
(
  'Bamboo Cutting Board Set',
  'Set de Tablas de Cortar de Bambú',
  'Set of three eco-friendly bamboo cutting boards in graduated sizes with juice grooves. Naturally antimicrobial and gentle on knife edges.',
  'Set de tres tablas de cortar de bambú ecológico en tamaños escalonados con ranuras para jugos. Naturalmente antimicrobiano y suave con el filo de los cuchillos.',
  34.99, 'home', 'https://placehold.co/400x300?text=CuttingBoards'
),
(
  'Aromatherapy Diffuser',
  'Difusor de Aromaterapia',
  'Ultrasonic essential oil diffuser with seven ambient light colors, whisper-quiet operation, and an auto-shutoff when water runs low.',
  'Difusor ultrasónico de aceites esenciales con siete colores de luz ambiental, funcionamiento silencioso y apagado automático cuando el agua se acaba.',
  29.99, 'home', 'https://placehold.co/400x300?text=Diffuser'
),
(
  'Modular Wall Shelf System',
  'Sistema de Estantes Modulares de Pared',
  'Mix-and-match floating shelves in solid pine with invisible steel brackets. Easy to install and fully adjustable to fit any wall space.',
  'Estantes flotantes de pino macizo con soportes de acero ocultos, combinables entre sí. Fáciles de instalar y completamente ajustables para aprovechar cualquier pared.',
  89.99, 'home', 'https://placehold.co/400x300?text=WallShelves'
),

-- Outdoor (5)
(
  'Ultralight Trekking Poles',
  'Bastones de Senderismo Ultraligeros',
  'Collapsible carbon-fiber trekking poles with cork grips and quick-adjust locking. Pack down to 38cm — perfect for summit pushes.',
  'Bastones plegables de fibra de carbono con empuñaduras de corcho y ajuste rápido. Se compactan a 38 cm, ideales para ascensos de cumbre.',
  99.99, 'outdoor', 'https://placehold.co/400x300?text=TrekkingPoles'
),
(
  'Insulated Stainless Water Bottle',
  'Botella de Agua de Acero Inoxidable con Aislamiento',
  'Double-wall vacuum-insulated bottle that keeps drinks cold for 24 hours or hot for 12. Wide mouth for easy cleaning and ice cubes.',
  'Botella con doble pared y vacío que mantiene las bebidas frías 24 horas y calientes 12. Boca ancha para limpiarla fácilmente y agregar hielos.',
  34.99, 'outdoor', 'https://placehold.co/400x300?text=WaterBottle'
),
(
  'Three-Season Sleeping Bag',
  'Saco de Dormir para Tres Estaciones',
  'Synthetic-fill sleeping bag rated to 20°F (-7°C) with a snag-free zipper draft tube and a compression stuff sack included.',
  'Saco de dormir con relleno sintético certificado hasta -7°C, con tubo cortaviento en el cierre y bolsa de compresión incluida.',
  129.99, 'outdoor', 'https://placehold.co/400x300?text=SleepingBag'
),
(
  'Headlamp 350 Lumens',
  'Linterna Frontal 350 Lúmenes',
  'Lightweight rechargeable headlamp with red night-vision mode, adjustable beam, and IPX4 water resistance. Charges via USB-C in 2 hours.',
  'Linterna frontal recargable con modo nocturno en rojo, haz ajustable y resistencia al agua IPX4. Se carga por USB-C en 2 horas.',
  39.99, 'outdoor', 'https://placehold.co/400x300?text=Headlamp'
),
(
  'Portable Camping Hammock',
  'Hamaca de Camping Portátil',
  'Lightweight nylon hammock with strong carabiner clips and tree straps included. Sets up between any two trees in under five minutes and holds up to 400 lbs.',
  'Hamaca de nylon ligera con mosquetones resistentes y cinchas para árbol incluidas. Se instala entre dos árboles en menos de cinco minutos y soporta hasta 180 kg.',
  49.99, 'outdoor', 'https://placehold.co/400x300?text=Hammock'
);

-- Feature flags
INSERT INTO feature_flags (flag_key, enabled, variants) VALUES
  ('product_card_layout', true, '{"control": "grid", "variant_a": "list"}'),
  ('search_algorithm', true, '{"control": "basic", "variant_a": "fuzzy"}')
ON CONFLICT (flag_key) DO NOTHING;
