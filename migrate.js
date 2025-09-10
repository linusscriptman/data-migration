// migrate.js
import { calendarEvents } from './cal-event-data.js';

const schemas = {
    'Social': ['id', 'status', 'title', 'start', 'location', 'locationURL', 'guidance', 'photosURL'],
    'Beginner Ride': ['id', 'status', 'title', 'start', 'meetLocation', 'meetLocationURL', 'duration', 'guidance'],
    'Regular Ride': ['id', 'status', 'title', 'start', 'destination', 'rideDistance', 'rideDuration', 'meetLocation', 'meetLocationURL', 'guidance'],
    'Longer Ride': ['id', 'status', 'title', 'start', 'destination', 'rideDistance', 'rideDuration', 'meetLocation', 'meetLocationURL', 'guidance', 'rideNotes', 'routeMapURL', 'photosURL'],
};

function escapeCsv(value) {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

console.log('--- START MIGRATION SCRIPT ---\n');

for (const eventType in schemas) {
    const headers = schemas[eventType];
    const eventsOfType = calendarEvents.filter(e => e.eventType === eventType);

    if (eventsOfType.length > 0) {
        console.log(`\n✅ Found ${eventsOfType.length} event(s) for sheet: "${eventType}"`);
        console.log(`📋 Copy the block below and paste it into cell A2 of the "${eventType}" sheet:\n`);

        const rows = eventsOfType.map((event, index) => {
            const props = event.extendedProps || {};
            const flatEvent = { id: index + 1, status: 'Published', ...event, ...props };
            const rowData = headers.map(header => escapeCsv(flatEvent[header]));
            return rowData.join('\t'); // Use TAB as a separator for easy pasting
        }).join('\n');
        
        console.log(rows);
        console.log('\n---');
    }
}

console.log('--- END MIGRATION SCRIPT ---');
