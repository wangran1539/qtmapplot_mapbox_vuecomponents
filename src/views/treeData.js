let treeData = [
  {
      "id": "水域_id",
      "name": "水域",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "1",
              "name": "水系",
              "layers": "vec_marinas_area,vec_cn_river_line_bu,vec_row_water_polygon,vec_row_river_line,vec_water_areas_layer,vec_waterway_other_intermittent,vec_waterway_other,vec_water_way_name,vec_waterway/label/dock,vec_changjianghuanghe_label,vec_water area/label/glacier,vec_row_water_label",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "植被与居民地_id",
      "name": "植被与居民地",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "2",
              "name": "居民地及各土地利用",
              "layers": "vec_green_polygons,vec_landcover_subclasses,vec_landuse_pattern,vec_protected_areas,vec_landuse_line,vec_landuse_outline,vec_tourism_boundary_line,vec_waterway-bridge-case,vec_waterway-bridge,vec_harbour_outline,vec_road_area_bridge",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "3",
              "name": "建筑物",
              "layers": "vec_building/under_retail/fill,vec_building-transportation,vec_building,vec_osm3d-buildings_osm2",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "4",
              "name": "植被",
              "layers": "world_polygons_grass,vec_tree row,vec_trees",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "DEM_id",
      "name": "DEM",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "5",
              "name": "地形晕渲图",
              "layers": "vec_terrain-rgb-hillshade",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "6",
              "name": "海洋晕眩",
              "layers": "vec_ne_10m_bathymetry",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "陆地交通_id",
      "name": "陆地交通",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "7",
              "name": "铁路",
              "layers": "vec_tunnel_major_rail,vec_tunnel_major_rail_hatching,vec_road/platform/casing,vec_road/platform/line,vec_railway/monorail/casing,vec_railway/monorail/line,vec_railway/platform/casing,vec_railway/platform/line,vec_transportation area/platform/fill,vec_transportation area/platform/outline,vec_rail_subway,vec_rail_major,vec_rail_hatching,vec_bridge_major_rail,vec_bridge_major_rail_hatching",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "8",
              "name": "高速路",
              "layers": "vec_tunnel_motorway_casing,vec_tunnel_major_link,vec_tunnel_motorway,vec_road_major_link_casing,vec_road_motorway_casing,vec_road_major_link,vec_road_motorway,vec_bridge_major_link_casing,vec_bridge_motorway_casing,vec_bridge_major_link,vec_bridge_motorway,vec_bridge_major_link_casing_2,vec_bridge_trunk_casing_2,vec_bridge_motorway_casing_2,vec_bridge_major_link_2,vec_bridge_motorway_2",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "9",
              "name": "快速路",
              "layers": "vec_tunnel_trunk_casing,vec_tunnel_trunk,vec_road_trunk_casing,vec_road_trunk,vec_bridge_trunk_casing,vec_bridge_trunk,vec_bridge_trunk_2",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "10",
              "name": "国道",
              "layers": "vec_tunnel_primary_casing,vec_tunnel_primary,vec_road_primary_link_casing,vec_road_primary_casing,vec_road_primary_link,vec_road_primary,vec_bridge_primary_casing,vec_bridge_primary",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "11",
              "name": "省道",
              "layers": "vec_tunnel_secondary_casing,vec_tunnel_secondary,vec_road_secondary_casing,vec_road_secondary,vec_bridge_secondary_casing,vec_bridge_secondary",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "12",
              "name": "县道",
              "layers": "vec_tunnel_tertiary_casing,vec_tunnel_tertiary,vec_road_tertiary_casing,vec_road_tertiary,vec_bridge_tertiary_casing,vec_bridge_tertiary",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "13",
              "name": "普通路",
              "layers": "vec_tunnel_minor_casing,vec_tunnel_minor,vec_road_minor_low,vec_road_minor_casing,vec_road_minor,vec_bridge_minor_casing,vec_bridge_minor",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "14",
              "name": "小路",
              "layers": "vec_tunnel_service_track_casing,vec_tunnel_service_track,vec_highway_area/pedestrian,vec_road_path_steps,vec_road_service_track_casing,vec_road_service_track,vec_bridge_service_track_casing,vec_bridge_service_track",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "15",
              "name": "步行道",
              "layers": "vec_tunnel_path_pedestrian,vec_road_path_footway_casing,vec_road_path_footway,vec_road_pedestrian_casing,vec_road_pedestrian,vec_bridge_path_footway_outer_casing,vec_bridge_path_footway_casing,vec_bridge_path_footway",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "16",
              "name": "机场路",
              "layers": "vec_goods conveyor/casing,vec_goods conveyor/line",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "17",
              "name": "机场跑道",
              "layers": "vec_aeroway_all",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "18",
              "name": "自行车道",
              "layers": "vec_road_path_cycleway_casing,vec_road_path_cycleway,vec_bridge_path_cycleway_casing,vec_bridge_path_cycleway",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "19",
              "name": "在建道路",
              "layers": "vec_tunnel_construction,vec_road_construction,vec_bridge_construction",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "20",
              "name": "赛道",
              "layers": "vec_road_raceway",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "21",
              "name": "其他",
              "layers": "vec_road_area_pier,vec_road_pier,vec_road_area_platform,vec_road_area_pedestrian,vec_road_path-cycleway_oneway,vec_road_oneway",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "22",
              "name": "道路注记",
              "layers": "vec_road_label,vec_highway-shield",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "23",
              "name": "铁路",
              "layers": "vec_railway (tunnel)/label/subway",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "境界与政区_id",
      "name": "境界与政区",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "24",
              "name": "国家",
              "layers": "vec_cn_placenames_large_country,vec_cn_boundary_line_label,vec_row_boundary_line,vec_cn_boundary_line-bg,vec_cn_boundary_line_Undecided-bg,vec_cn_boundary_line,vec_cn_boundary_line_Undecided,vec_row_country_label",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "25",
              "name": "首都",
              "layers": "vec_row_provincial_capital,vec_placenames_capital",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "26",
              "name": "州/省",
              "layers": "vec_row_shengboundary_line,vec_cn_shengboundary_line,vec_admin_line_province_xianggang,vec_row_province_name,vec_vec_row_state_label_part2,vec_cn_province_name,vec_row_state_label",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "27",
              "name": "省会",
              "layers": "vec_cn_provincial_capital",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "28",
              "name": "城市",
              "layers": "vec_cn_state_names_taiwan,vec_row_placenames_medium_city,vec_row_placenames_capital,vec_placenames_medium_city",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "29",
              "name": "区县",
              "layers": "vec_cn_small_suburb,vec_cn_small_suburb_taiwan",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "30",
              "name": "乡镇",
              "layers": "vec_placenames_medium,vec_cn_placenames_medium_taiwan,vec_cn_medium_taiwan,vec_placenames_medium_town",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "31",
              "name": "村庄",
              "layers": "vec_administrative_boundary,vec_administrative boundary_name/level 9,vec_row_small_suburb,vec_cn_placenames_small_taiwan,vec_placenames_small_hamlet_farm,vec_placenames_small_village",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": true
  },
  {
      "id": "海洋与陆地_id",
      "name": "海洋与陆地",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "32",
              "name": "海岸线",
              "layers": "vec_coastlines_line,vec_cn_island_special_line",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "管线_id",
      "name": "管线",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "33",
              "name": "电力线",
              "layers": "vec_power_minor_line,vec_power line",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "34",
              "name": "电力设施",
              "layers": "vec_power tower",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": false
  },
  {
      "id": "航道_id",
      "name": "航道",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "35",
              "name": "轮渡",
              "layers": "vec_ferry route/casing,vec_ferry route/line,vec_ferry route/label/Default",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": true
  },
  {
      "id": "陆地地貌_id",
      "name": "陆地地貌",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "36",
              "name": "悬崖线",
              "layers": "vec_cliffs/embankment,vec_mountain_line",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": true
  },
  {
      "id": "军事区域_id",
      "name": "军事区域",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "37",
              "name": "军事区域",
              "layers": "vec_landuse_overlay,vec_landuse_overlay_pattern,vec_landcover/military/outline",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": true
  },
  {
      "id": "注记_id",
      "name": "注记",
      "layers": null,
      "showCheckBox":false,"displayLevel":1,"children": [
          {
              "id": "38",
              "name": "地理注记",
              "layers": "vec_point_regions,vec_vec_strait_point",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "39",
              "name": "普通注记",
              "layers": "vec_junctions_cross,vec_aeroways_label,vec_housenumber,vec_line_label/groyne,vec_landuse_label_polygons,vec_green_label_polygons,vec_amenity_low_priority_label,vec_amenity_points2,vec_amenity_points1,vec_OSM building/label/Default,vec_airport-label-major,vec_text_poly_low_zoom_label,vec_stations,vec_junctions_traffic,vec_OSM road_area/label/Default",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "40",
              "name": "海洋注记",
              "layers": "vec_ocean_text,vec_point_marine",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          },
          {
              "id": "41",
              "name": "重要岛屿注记",
              "layers": "vec_island_text_class2,vec_island_text_class1,vec_vec_war_zone_point_island2,vec_vec_war_zone_point_island1,vec_vec_war_zone_point_island3",
              "showCheckBox":false,"displayLevel":1,"children": null,
              "isLayer": 1,"isCheck":false,
              "open": true
          }
      ],
      "isLayer": 0,"isCheck":false,
      "open": true
  },
  {
    "id": "测试_id",
    "name": "测试",
    "layers": null,
    "showCheckBox":false,"displayLevel":1,"children": [
      {
        "id": "42",
        "name": "重要岛屿注记",
        "layers": "vec_island_text_class2,vec_island_text_class1,vec_vec_war_zone_point_island2,vec_vec_war_zone_point_island1,vec_vec_war_zone_point_island3",
        "showCheckBox":false,"displayLevel":1,"children": 
        [
          {
            "id": "43",
            "name": "重要岛屿注记",
            "layers": "vec_island_text_class2,vec_island_text_class1,vec_vec_war_zone_point_island2,vec_vec_war_zone_point_island1,vec_vec_war_zone_point_island3",
            "showCheckBox":false,"displayLevel":1,"children": null,
            "isLayer": 2,"isCheck":false,
            "open": true
        }
        ],
        "isLayer": 1,"isCheck":false,
        "open": true
    }
    ],
    "isLayer": 0,"isCheck":false,
    "open": true
  }
]
export {
  treeData
};