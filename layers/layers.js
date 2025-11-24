var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Pavimento2_1 = new ol.format.GeoJSON();
var features_Pavimento2_1 = format_Pavimento2_1.readFeatures(json_Pavimento2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pavimento2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pavimento2_1.addFeatures(features_Pavimento2_1);
var lyr_Pavimento2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pavimento2_1, 
                style: style_Pavimento2_1,
                popuplayertitle: 'Pavimento2',
                interactive: true,
    title: 'Pavimento2<br />\
    <img src="styles/legend/Pavimento2_1_0.png" /> 50,5 - 75,6<br />\
    <img src="styles/legend/Pavimento2_1_1.png" /> 75,6 - 90,1<br />\
    <img src="styles/legend/Pavimento2_1_2.png" /> 90,1 - 110,4<br />\
    <img src="styles/legend/Pavimento2_1_3.png" /> 110,4 - 117<br />\
    <img src="styles/legend/Pavimento2_1_4.png" /> 117 - 119,4<br />\
    <img src="styles/legend/Pavimento2_1_5.png" /> 119,4 - 506,7<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Pavimento2_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Pavimento2_1];
lyr_Pavimento2_1.set('fieldAliases', {'id': 'id', 'nome': 'Nome', 'area': 'Área', 'uso': 'Uso', 'capacidade': 'Capacidade', });
lyr_Pavimento2_1.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'area': 'TextEdit', 'uso': 'TextEdit', 'capacidade': 'TextEdit', });
lyr_Pavimento2_1.set('fieldLabels', {'id': 'hidden field', 'nome': 'inline label - visible with data', 'area': 'inline label - visible with data', 'uso': 'inline label - visible with data', 'capacidade': 'inline label - visible with data', });
lyr_Pavimento2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});