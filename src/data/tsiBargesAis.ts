export type AisSignalFreshness = 'recent' | 'stale' | 'stopped';

export interface TsiBargeAisInfo {
  id: string;
  name: string;
  aisName: string;
  mmsi: string;
  callSign?: string;
  vesselType: string;
  flag: string;
  aisClass: string;
  lat: number;
  lng: number;
  speedKnots: number;
  courseDeg: number;
  navStatus: string;
  voyage: string;
  atd?: string;
  eta?: string;
  lastSignalText: string;
  vesselLocalTime: string;
  freshness: AisSignalFreshness;
  observation: string;
  source: 'report' | 'live';
}

export const AIS_REPORT_TIMESTAMP = '28/12/2026 17h00';

/**
 * Embarcações AIS registradas no Relatório AIS INTERSAL (28/12/2026 ~17h00)
 * Posições extraídas dos registros AIS do relatório (com atualização automática
 * via Open Waters AIS quando houver sinal ao vivo na região).
 */
export const TSI_BARGES_AIS: TsiBargeAisInfo[] = [
  {
    id: 'comandante-paschoal',
    name: 'COMANDANTE PASCHOAL',
    aisName: 'COMTE PASCHOAL',
    mmsi: '710002956',
    callSign: 'PU3006',
    vesselType: 'Dry Cargo',
    flag: 'Brasil',
    aisClass: 'Classe B',
    lat: -4.81671,
    lng: -37.039026,
    speedKnots: 0.0,
    courseDeg: 135,
    navStatus: 'Parada na área do terminal (Classe B)',
    voyage: 'Termisa (BR TET) → Termisa (BR TET)',
    atd: '27/12/2026 16h34 (UTC-3)',
    eta: 'Não reportado',
    lastSignalText: 'Recente no relatório (há 10 min)',
    vesselLocalTime: '28/12/2026 16h49 (UTC-3)',
    freshness: 'recent',
    observation: 'Parada (0 kn) na área do terminal TSI, sinal AIS recente na consulta.',
    source: 'report',
  },
  {
    id: 'dona-yolanda',
    name: 'DONA YOLANDA',
    aisName: 'D YOLANDA',
    mmsi: '710001438',
    callSign: 'PY2028',
    vesselType: 'Dry Cargo',
    flag: 'Brasil',
    aisClass: 'Classe B',
    lat: -4.81303,
    lng: -37.033,
    speedKnots: 0.1,
    courseDeg: 326,
    navStatus: 'Praticamente parada no terminal (Classe B)',
    voyage: 'Termisa (BR TET) → Termisa (BR TET)',
    atd: '27/12/2026 11h57 (UTC-3)',
    eta: 'Não reportado',
    lastSignalText: 'Recente no relatório (há 11 min)',
    vesselLocalTime: '28/12/2026 16h49 (UTC-3)',
    freshness: 'recent',
    observation: 'Praticamente parada (0,1 kn) na área do terminal TSI, sinal AIS recente na consulta.',
    source: 'report',
  },
  {
    id: 'dona-zita',
    name: 'DONA ZITA',
    aisName: 'DONA ZITA',
    mmsi: '710001439',
    callSign: 'PR4414',
    vesselType: 'Dry Cargo',
    flag: 'Brasil',
    aisClass: 'Classe B',
    lat: -4.962,
    lng: -37.1365,
    speedKnots: 7.0,
    courseDeg: 104,
    navStatus: 'Última posição navegando (sinal defasado)',
    voyage: 'Termisa (BR TET) → Desconhecido',
    atd: '27/12/2026 21h55 (UTC-3)',
    eta: 'Não reportado',
    lastSignalText: 'Sinal defasado (há 10h15 na consulta)',
    vesselLocalTime: '28/12/2026 06h46 (UTC-3)',
    freshness: 'stale',
    observation: 'Último sinal no canal do Rio Mossoró a 7 kn, rumo 104°. Posição atual não confirmada pelo AIS.',
    source: 'report',
  },
  {
    id: 'ns-das-vitorias',
    name: 'N.S. DAS VITORIAS',
    aisName: 'N S DAS VITORIAS',
    mmsi: '710001436',
    vesselType: 'Dry Cargo',
    flag: 'Brasil',
    aisClass: 'Classe B',
    lat: -4.885,
    lng: -37.11,
    speedKnots: 4.4,
    courseDeg: 101,
    navStatus: 'Última posição navegando (sinal defasado)',
    voyage: 'Termisa (BR TET) → Desconhecido',
    atd: '27/12/2026 18h42 (UTC-3)',
    eta: 'Não reportado',
    lastSignalText: 'Sinal defasado (há 21h57 na consulta)',
    vesselLocalTime: '27/12/2026 19h05 (UTC-3)',
    freshness: 'stale',
    observation: 'Último sinal navegando a 4,4 kn, rumo 101°. Dado defasado — posição atual não confirmada.',
    source: 'report',
  },
  {
    id: 'porto-de-galinhos',
    name: 'PORTO DE GALINHOS',
    aisName: 'PORTO DE GALINHOS',
    mmsi: '710008471',
    callSign: 'PU9923',
    vesselType: 'Dry Cargo',
    flag: 'Brasil',
    aisClass: 'Stopped (parada)',
    lat: -5.068,
    lng: -36.345,
    speedKnots: 0.1,
    courseDeg: 306,
    navStatus: 'Stopped (sinal AIS parado desde 08/11/2026)',
    voyage: 'Termisa (BR TET) → Barra (GB BRR)',
    atd: '22/11/2026 00h16 (UTC-3)',
    eta: '23/11/2026 13h47 (vencido)',
    lastSignalText: 'Parado há 1 mês e 20 dias',
    vesselLocalTime: '08/11/2026 08h00 (UTC-3)',
    freshness: 'stopped',
    observation: 'Último registro na costa de Guamaré/RN em 08/11/2026. Viagem e ETA antigos não confirmam posição atual.',
    source: 'report',
  },
];

interface OpenWatersFeature {
  id?: number | string;
  geometry?: {
    type?: string;
    coordinates?: [number, number];
  };
  properties?: {
    mmsi?: number | string;
    name?: string;
    callsign?: string;
    sog?: number;
    cog?: number;
    heading?: number;
    position_at?: string;
    seen?: string;
    destination?: string;
  };
}

/**
 * Consulta embarcações AIS ao vivo na região da Costa Branca / RN via Open Waters AIS (GeoJSON público).
 * Quando retornar dados para algum MMSI cadastrado, atualiza a posição no mapa automaticamente.
 */
export async function fetchLiveRegionalAisVessels(): Promise<TsiBargeAisInfo[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(
      'https://ais.openwaters.io/v1/vessels?bbox=-37.6,-5.5,-35.8,-4.3',
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!res.ok) return [];
    const data = await res.json();
    const features: OpenWatersFeature[] = Array.isArray(data?.features) ? data.features : [];

    return features
      .filter((f) => Array.isArray(f.geometry?.coordinates) && f.geometry!.coordinates.length === 2)
      .map((f) => {
        const [c0, c1] = f.geometry!.coordinates!;
        // GeoJSON standard is [lon, lat], detect safely for RN coordinates (lat ~ -5, lon ~ -37)
        const isLonFirst = Math.abs(c0) > 20;
        const lng = isLonFirst ? c0 : c1;
        const lat = isLonFirst ? c1 : c0;
        const props = f.properties || {};
        const mmsi = String(props.mmsi || f.id || '');
        const seenIso = props.position_at || props.seen;
        const seenDate = seenIso ? new Date(seenIso) : null;
        const seenStr =
          seenDate && !isNaN(seenDate.getTime())
            ? seenDate.toLocaleString('pt-BR', { timeZone: 'America/Fortaleza' })
            : 'Tempo real';

        return {
          id: `live-${mmsi}`,
          name: (props.name || `EMBARCAÇÃO AIS ${mmsi}`).trim(),
          aisName: (props.name || mmsi).trim(),
          mmsi,
          callSign: props.callsign?.trim() || undefined,
          vesselType: 'Embarcação AIS',
          flag: 'AIS Regional',
          aisClass: 'AIS Ao Vivo',
          lat,
          lng,
          speedKnots: typeof props.sog === 'number' ? Number(props.sog.toFixed(1)) : 0,
          courseDeg:
            typeof props.cog === 'number'
              ? Math.round(props.cog)
              : typeof props.heading === 'number' && props.heading <= 360
              ? Math.round(props.heading)
              : 0,
          navStatus: 'Sinal AIS Ao Vivo',
          voyage: props.destination?.trim() || 'Destino não reportado',
          lastSignalText: `Ao vivo (${seenStr})`,
          vesselLocalTime: seenStr,
          freshness: 'recent' as AisSignalFreshness,
          observation: 'Posição recebida ao vivo pela rede pública Open Waters AIS.',
          source: 'live' as const,
        };
      });
  } catch {
    return [];
  }
}

export function buildVesselFinderAisUrl(options: {
  lat: number;
  lon: number;
  zoom: number;
  mmsi?: string | null;
  showTrack?: boolean;
}): string {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://tsicontrole.com';

  const params = new URLSearchParams({
    zoom: String(options.zoom),
    lat: String(options.lat),
    lon: String(options.lon),
    width: '100%',
    height: '600',
    names: 'true',
    track: options.showTrack ? 'true' : 'false',
    fleet: 'false',
    fleet_name: 'false',
    fleet_hide_old_positions: 'false',
    clicktoact: 'false',
    store_pos: 'false',
    ra: origin,
  });

  if (options.mmsi) {
    params.set('mmsi', options.mmsi);
  }

  return `https://www.vesselfinder.com/aismap?${params.toString()}`;
}
