import { Injectable } from '@angular/core';
import { DayData } from '../models/visitor-datal.model';

@Injectable({
  providedIn: 'root',
})
export class VisitorDataService {
  private data: DayData[] = [
    {
        "dayOfWeek": "Sunday",
        "visistorCounts": 1249,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 38
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 98
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 129
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 157
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 164
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 144
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 145
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 130
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 98
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 71
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 49
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 21
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 6
            }
        ]
    },
    {
        "dayOfWeek": "Monday",
        "visistorCounts": 893,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 46
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 67
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 78
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 97
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 95
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 84
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 97
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 90
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 83
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 70
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 53
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 29
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 6
            }
        ]
    },
    {
        "dayOfWeek": "Tuesday",
        "visistorCounts": 977,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 48
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 76
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 92
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 104
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 111
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 96
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 103
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 92
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 91
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 74
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 55
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 30
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 7
            }
        ]
    },
    {
        "dayOfWeek": "Wednesday",
        "visistorCounts": 980,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 41
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 76
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 96
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 89
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 104
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 90
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 101
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 98
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 88
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 91
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 66
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 33
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 7
            }
        ]
    },
    {
        "dayOfWeek": "Thursday",
        "visistorCounts": 1080,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 39
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 81
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 106
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 114
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 112
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 113
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 106
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 112
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 89
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 89
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 72
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 34
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 15
            }
        ]
    },
    {
        "dayOfWeek": "Friday",
        "visistorCounts": 1283,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 54
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 94
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 125
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 123
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 140
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 126
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 124
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 118
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 114
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 114
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 92
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 49
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 12
            }
        ]
    },
    {
        "dayOfWeek": "Saturday",
        "visistorCounts": 1571,
        "hours": [
            {
                "hour": "09:00:00",
                "visitorCounts": 62
            },
            {
                "hour": "10:00:00",
                "visitorCounts": 136
            },
            {
                "hour": "11:00:00",
                "visitorCounts": 157
            },
            {
                "hour": "12:00:00",
                "visitorCounts": 172
            },
            {
                "hour": "13:00:00",
                "visitorCounts": 169
            },
            {
                "hour": "14:00:00",
                "visitorCounts": 172
            },
            {
                "hour": "15:00:00",
                "visitorCounts": 187
            },
            {
                "hour": "16:00:00",
                "visitorCounts": 162
            },
            {
                "hour": "17:00:00",
                "visitorCounts": 110
            },
            {
                "hour": "18:00:00",
                "visitorCounts": 111
            },
            {
                "hour": "19:00:00",
                "visitorCounts": 82
            },
            {
                "hour": "20:00:00",
                "visitorCounts": 43
            },
            {
                "hour": "21:00:00",
                "visitorCounts": 10
            }
        ]
    }
]


  getData(): DayData[] {
    return this.data;
  }


}
