var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_west_bengal_1 = new ol.format.GeoJSON();
var features_west_bengal_1 = format_west_bengal_1.readFeatures(json_west_bengal_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_west_bengal_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_west_bengal_1.addFeatures(features_west_bengal_1);
var lyr_west_bengal_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_west_bengal_1, 
                style: style_west_bengal_1,
                popuplayertitle: 'west_bengal',
                interactive: true,
                title: '<img src="styles/legend/west_bengal_1.png" /> west_bengal'
            });
var format_IITKGP_2 = new ol.format.GeoJSON();
var features_IITKGP_2 = format_IITKGP_2.readFeatures(json_IITKGP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IITKGP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IITKGP_2.addFeatures(features_IITKGP_2);
var lyr_IITKGP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IITKGP_2, 
                style: style_IITKGP_2,
                popuplayertitle: 'IIT KGP',
                interactive: true,
                title: '<img src="styles/legend/IITKGP_2.png" /> IIT KGP'
            });
var format_KGP_BUILDINGS__3 = new ol.format.GeoJSON();
var features_KGP_BUILDINGS__3 = format_KGP_BUILDINGS__3.readFeatures(json_KGP_BUILDINGS__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KGP_BUILDINGS__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KGP_BUILDINGS__3.addFeatures(features_KGP_BUILDINGS__3);
var lyr_KGP_BUILDINGS__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KGP_BUILDINGS__3, 
                style: style_KGP_BUILDINGS__3,
                popuplayertitle: 'KGP_BUILDINGS_',
                interactive: true,
                title: '<img src="styles/legend/KGP_BUILDINGS__3.png" /> KGP_BUILDINGS_'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_west_bengal_1.setVisible(true);lyr_IITKGP_2.setVisible(true);lyr_KGP_BUILDINGS__3.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_west_bengal_1,lyr_IITKGP_2,lyr_KGP_BUILDINGS__3];
lyr_west_bengal_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'ID_2': 'ID_2', 'NAME_2': 'NAME_2', 'ID_3': 'ID_3', 'NAME_3': 'NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'NL_NAME_3': 'NL_NAME_3', 'VARNAME_3': 'VARNAME_3', });
lyr_IITKGP_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_KGP_BUILDINGS__3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_west_bengal_1.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'ID_2': '', 'NAME_2': '', 'ID_3': '', 'NAME_3': '', 'TYPE_3': '', 'ENGTYPE_3': '', 'NL_NAME_3': '', 'VARNAME_3': '', });
lyr_IITKGP_2.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_KGP_BUILDINGS__3.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_west_bengal_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'ID_2': 'no label', 'NAME_2': 'no label', 'ID_3': 'no label', 'NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'NL_NAME_3': 'no label', 'VARNAME_3': 'no label', });
lyr_IITKGP_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_KGP_BUILDINGS__3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_KGP_BUILDINGS__3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});