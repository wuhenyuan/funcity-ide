const { maptalks } = window;
export default function useMap(dom) {
  const map = new maptalks.Map(dom, {
    center: [113.33515462, 23.14585],
    zoom: 18,
    pitch: 45,
    centerCross: true,
    attribution: false,
    zoomControl: true, // add zoom control
    scaleControl: true, // add scale control
    overviewControl: false // add overview control
    // baseLayer: new maptalks.TileLayer('base', {
    //   urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
    //   subdomains: ['a', 'b', 'c', 'd'],
    //   attribution:
    //     '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    // })
  });
  const threeLayer = new maptalks.ThreeLayer('three');
  const groupLayer = new maptalks.GroupGLLayer('group', [threeLayer]);
  groupLayer.addTo(map);

  window.map = map;
  return map;
}
