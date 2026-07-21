
const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({

  // ===== BASIC DETAILS =====
  trainNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  trainName: {
    type: String,
    required: true,
    trim: true
  },

  operator: {
    type: String,
    default: "Indian Railways"
  },

  trainType: {
    type: String,
    enum: [
      "Express",
      "Superfast",
      "Rajdhani",
      "Shatabdi",
      "Duronto",
      "Passenger",
      "Local"
    ],
    default: "Express"
  },

  // ===== STATION DETAILS =====
 
  


  fromStation: {
    stationName: {
      type: String
    },

    stationCode: {
      type: String
    },
     city: {
      type: String
    }

  },

  toStation: {
    stationName: {
      type: String
    },

    stationCode: {
      type: String
    },
     city: {
      type: String
    }
  },

  // ===== JOURNEY TIMINGS =====
  departureTime: {
    type: String,
    required: true
  },

  arrivalTime: {
    type: String,
    required: true
  },

  durationMinutes: {
    type: Number,
    required: true
  },

  journeyStartDate: {
    type: Date
  },

  journeyEndDate: {
    type: Date
  },

  // ===== RUNNING DAYS =====
  runningDays: [
    {
      type: String,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ]
    }
  ],

  // ===== TRAIN STOPS =====
  stops: [
    {
      stopNumber: {
        type: Number
      },

      day: {
        type: Number
      },

      stationName: {
        type: String
      },

      stationCode: {
        type: String
      },

      arrivalTime: {
        type: String
      },

      departureTime: {
        type: String
      },

      haltTime: {
        type: String
      },

      distance: {
        type: Number
      }
    }
  ],

  // ===== FEATURES =====
  pantryAvailable: {
    type: Boolean,
    default: false
  },

  tatkalAvailable: {
    type: Boolean,
    default: false
  },

  underMaintenance: {
    type: Boolean,
    default: false
  },

  isActive: {
    type: Boolean,
    default: true
  },

  // ===== TRAIN CLASSES =====
  classes: [
    {
      classType: {
        type: String,
        enum: [
          "SL",
          "3AC",
          "2AC",
          "1AC",
          "CC",
          "2S"
        ]
      },

      baseFare: {
        type: Number
      },

      totalSeats: {
        type: Number
      },

      availableSeats: {
        type: Number
      }
    }
  ],

  // ===== CANCELLATION =====
  cancellationPolicy: {
    type: String
  },

  // ===== SELLER =====
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company",
    required: true
  }

},
{
  timestamps: true
});

module.exports = mongoose.model("Train", trainSchema);


