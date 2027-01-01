var APP_DATA = {
  "scenes": [
    {
      "id": "0-2",
      "name": "2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1000,
      "initialViewParameters": {
        "yaw": -0.03703720313836101,
        "pitch": 0,
        "fov": 1.399088821543312
      },
      "linkHotspots": [
        {
          "yaw": 0.04905190053911923,
          "pitch": 0.5273791461836126,
          "rotation": 0,
          "target": "1-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-3",
      "name": "3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.131917066514042,
          "pitch": 0.629080443370043,
          "rotation": 0,
          "target": "0-2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
