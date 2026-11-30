/*
  Estoque da Select Car: lista única usada pela landing page (index.html),
  pelo estoque (estoque.html) e pelo visualizador 3D (carro-3d.html).

  Para cada carro:
    photo      foto principal (cartões e ficha)
    studio     true quando a foto principal é recortada em fundo branco
    featured   true para aparecer como "Oferta da semana" na landing page
    badge      selo opcional no cartão
    views3d    fotos recortadas em fundo branco (1800 x 760) para o 3D:
                 front  frente 3/4 com a dianteira virada para a esquerda
                 side   lateral com a dianteira virada para a direita (opcional)
                 rear   traseira 3/4 com a traseira virada para a esquerda
               As fotos são espelhadas automaticamente para mostrar o outro lado.
    ar         (opcional) modelo 3D .glb do carro para a realidade aumentada (ar.html),
               ex.: ar: 'assets/modelos/civic.glb'. Sem ele, ar.html mostra o modelo
               de demonstração. arColors: [['NomeDaVariante', 'Rótulo', '#cor'], ...]

  Dados e fotos de EXEMPLO: troque pelos carros reais da loja.
*/
window.SC_CARS = [
  { id: 'hilux', name: 'Toyota Hilux SRV 2.8 4x4', brand: 'Toyota', type: 'Picape', year: 2023, km: 41000, gear: 'Automático', fuel: 'Diesel', color: 'Preto', price: 259900,
    photo: 'assets/img/carro-hilux.jpg', badge: 'Oferta da semana', featured: true,
    views3d: { front: 'assets/3d/hilux_0.jpg', rear: 'assets/3d/hilux_1.jpg' },
    items: ['Tração 4x4', 'Ar digital', 'Bancos em couro', 'Multimídia com CarPlay', 'Câmera de ré', 'Controle de estabilidade'] },
  { id: 'corolla', name: 'Toyota Corolla XEi 2.0', brand: 'Toyota', type: 'Sedã', year: 2012, km: 98000, gear: 'Automático', fuel: 'Flex', color: 'Prata', price: 62900,
    photo: 'assets/corolla-recorte.jpg', studio: true, badge: 'Interior 360°',
    views3d: { front: 'assets/corolla-dianteira.jpg', side: 'assets/corolla-lateral.jpg', rear: 'assets/corolla-traseira.jpg' },
    items: ['Ar-condicionado digital', 'Bancos em couro', 'Comandos no volante', 'Rodas de liga leve'] },
  { id: 'tcross', name: 'Volkswagen T-Cross 200 TSI', brand: 'Volkswagen', type: 'SUV', year: 2022, km: 35000, gear: 'Automático', fuel: 'Flex', color: 'Prata', price: 119900,
    photo: 'assets/img/carro-tcross.jpg', badge: 'Baixa km',
    views3d: { front: 'assets/3d/tcross_0.jpg', rear: 'assets/3d/tcross_1.jpg' },
    items: ['Ar digital', 'Câmera de ré', 'Multimídia', 'Piloto automático', 'Seis airbags'] },
  { id: 'civic', name: 'Honda Civic EXL 2.0', brand: 'Honda', type: 'Sedã', year: 2018, km: 54000, gear: 'Automático', fuel: 'Flex', color: 'Preto', price: 104900,
    photo: 'assets/img/carro-civic.jpg', badge: 'Novo no estoque',
    views3d: { front: 'assets/3d/civic_0.jpg', side: 'assets/3d/civic_1.jpg', rear: 'assets/3d/civic_2.jpg' },
    items: ['Ar digital dual zone', 'Bancos em couro', 'Multimídia', 'Câmera de ré', 'Partida por botão'] },
  { id: 'toro', name: 'Fiat Toro Freedom 1.8', brand: 'Fiat', type: 'Picape', year: 2022, km: 48000, gear: 'Automático', fuel: 'Flex', color: 'Cinza', price: 114900,
    photo: 'assets/img/carro-toro.jpg',
    views3d: { front: 'assets/3d/toro_0.jpg', rear: 'assets/3d/toro_1.jpg' },
    items: ['Ar-condicionado', 'Multimídia', 'Capota marítima', 'Sensor de estacionamento'] },
  { id: 'renegade', name: 'Jeep Renegade Longitude 1.8', brand: 'Jeep', type: 'SUV', year: 2018, km: 67000, gear: 'Automático', fuel: 'Flex', color: 'Preto', price: 79900,
    photo: 'assets/img/carro-renegade.jpg',
    views3d: { front: 'assets/3d/renegade_0.jpg', rear: 'assets/3d/renegade_1.jpg' },
    items: ['Ar digital dual zone', 'Multimídia', 'Sensor de estacionamento', 'Rodas de liga leve'] },
  { id: 'onix', name: 'Chevrolet Onix Activ 1.4', brand: 'Chevrolet', type: 'Hatch', year: 2017, km: 64000, gear: 'Automático', fuel: 'Flex', color: 'Laranja', price: 57900,
    photo: 'assets/img/carro-onix.jpg',
    views3d: { front: 'assets/3d/onix_0.jpg', rear: 'assets/3d/onix_1.jpg' },
    items: ['Ar-condicionado', 'Multimídia MyLink', 'Direção elétrica', 'Vidros elétricos'] },
  { id: 'hb20', name: 'Hyundai HB20 Comfort Plus 1.0', brand: 'Hyundai', type: 'Hatch', year: 2016, km: 71000, gear: 'Manual', fuel: 'Flex', color: 'Preto', price: 49900,
    photo: 'assets/img/carro-hb20.jpg', badge: 'Menor preço',
    views3d: { front: 'assets/3d/hb20_1.jpg', side: 'assets/3d/hb20_0.jpg', rear: 'assets/3d/hb20_2.jpg' },
    items: ['Ar-condicionado', 'Direção hidráulica', 'Vidros elétricos', 'Travas elétricas'] },
];

window.SC_CREDITS = [
  ['Toyota Hilux', 'LuvsMG481', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2022_Toyota_HiLux_2.4_V_front.jpg'],
  ['Volkswagen T-Cross', 'Tokumeigakarinoaoshima', 'CC0', 'https://commons.wikimedia.org/wiki/File:Volkswagen_T-CROSS_TSI_R-Line_(3BA-C1DKR)_front.jpg'],
  ['Honda Civic', 'Vauxford', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2018_Honda_Civic_Saloon_Front.jpg'],
  ['Fiat Toro', 'NaBUru38', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fiat_Toro_2022_1.8_Freedom_in_Punta_del_Este_(front).jpg'],
  ['Jeep Renegade', 'Cutlass', 'CC0', 'https://commons.wikimedia.org/wiki/File:2017_Jeep_Renegade_Latitude_in_Black,_front_left,_06-23-2026.jpg'],
  ['Chevrolet Onix', 'Maxi-Napo-99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2016_Chevrolet_Onix_Activ_1.4_(front).jpg'],
  ['Hyundai HB20', 'Mariordo (Mario Roberto Durán Ortiz)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Hyundai_HB20_06_2016_BSB_2593.jpg'],
  ['Fotos dos clientes', 'rostos gerados por IA (pessoas que não existem)', 'Domínio público', 'https://commons.wikimedia.org/wiki/Category:AI-generated_realistic_faces'],
];
