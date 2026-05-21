var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: true,
    title: 'kecamatan_genteng_ar<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_0.png" /> Embong Kaliasin<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_1.png" /> Genteng<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_2.png" /> Kapasari<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_3.png" /> Ketabang<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_4.png" /> Peneleh<br />' });
var format_jalan_clean_2 = new ol.format.GeoJSON();
var features_jalan_clean_2 = format_jalan_clean_2.readFeatures(json_jalan_clean_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_clean_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_clean_2.addFeatures(features_jalan_clean_2);
var lyr_jalan_clean_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_clean_2, 
                style: style_jalan_clean_2,
                popuplayertitle: 'jalan_clean',
                interactive: true,
                title: '<img src="styles/legend/jalan_clean_2.png" /> jalan_clean'
            });
var format_halte_pt_3 = new ol.format.GeoJSON();
var features_halte_pt_3 = format_halte_pt_3.readFeatures(json_halte_pt_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_pt_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_pt_3.addFeatures(features_halte_pt_3);
var lyr_halte_pt_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_pt_3, 
                style: style_halte_pt_3,
                popuplayertitle: 'halte_pt',
                interactive: true,
                title: '<img src="styles/legend/halte_pt_3.png" /> halte_pt'
            });
var format_Servicearealines_4 = new ol.format.GeoJSON();
var features_Servicearealines_4 = format_Servicearealines_4.readFeatures(json_Servicearealines_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Servicearealines_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Servicearealines_4.addFeatures(features_Servicearealines_4);
var lyr_Servicearealines_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Servicearealines_4, 
                style: style_Servicearealines_4,
                popuplayertitle: 'Service area (lines)',
                interactive: true,
                title: '<img src="styles/legend/Servicearealines_4.png" /> Service area (lines)'
            });

lyr_Positronretina_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_jalan_clean_2.setVisible(true);lyr_halte_pt_3.setVisible(true);lyr_Servicearealines_4.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_kecamatan_genteng_ar_1,lyr_jalan_clean_2,lyr_halte_pt_3,lyr_Servicearealines_4];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'LuasAsli': 'LuasAsli', 'LuasTerjan': 'LuasTerjan', 'P_Trjgkau': 'P_Trjgkau', 'P_TidakTer': 'P_TidakTer', });
lyr_jalan_clean_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_halte_pt_3.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', });
lyr_Servicearealines_4.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'LuasAsli': 'TextEdit', 'LuasTerjan': 'TextEdit', 'P_Trjgkau': 'TextEdit', 'P_TidakTer': 'Range', });
lyr_jalan_clean_2.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', });
lyr_halte_pt_3.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', });
lyr_Servicearealines_4.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'type': '', 'start': '', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'full_id': 'hidden field', 'Kecamatan': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'LuasAsli': 'hidden field', 'LuasTerjan': 'hidden field', 'P_Trjgkau': 'hidden field', 'P_TidakTer': 'hidden field', });
lyr_jalan_clean_2.set('fieldLabels', {'fid': 'hidden field', 'osm_id': 'hidden field', 'bridge': 'hidden field', 'tunnel': 'hidden field', 'width': 'hidden field', 'highway': 'hidden field', 'surface': 'hidden field', 'railway': 'hidden field', 'layer': 'hidden field', 'oneway': 'hidden field', 'name': 'hidden field', 'smoothness': 'hidden field', });
lyr_halte_pt_3.set('fieldLabels', {'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'hidden field', 'Sumber': 'hidden field', });
lyr_Servicearealines_4.set('fieldLabels', {'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Sumber': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', });
lyr_Servicearealines_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});