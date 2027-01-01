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

export function buildMyShipTrackingAisUrl(options: {
  lat: number;
  lon: number;
  zoom: number;
  mmsi?: string | null;
}): string {
  const ref =
    typeof window !== 'undefined' && window.location.href
      ? window.location.href
      : 'https://tsicontrole.com';

  const params = new URLSearchParams({
    zoom: String(options.zoom),
    lat: String(options.lat),
    lng: String(options.lon),
    show_menu: 'false',
    show_info: 'true',
    show_names: '1',
    scroll_wheel: 'true',
    ref,
  });

  if (options.mmsi) {
    params.set('mmsi', options.mmsi);
  }

  return `https://embed.myshiptracking.com/embed?myst&${params.toString()}`;
}

