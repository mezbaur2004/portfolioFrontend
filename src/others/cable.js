// The network cable drawn in the hero and the contact section.
//
// Inside an Ethernet cable are eight wires in four colour pairs. This is the
// T568B order they are crimped in, first pin to last. `striped` wires are
// white with a coloured band.
export const WIRES = [
    { colour: 'orange', striped: true },
    { colour: 'orange' },
    { colour: 'green', striped: true },
    { colour: 'blue' },
    { colour: 'blue', striped: true },
    { colour: 'green' },
    { colour: 'brown', striped: true },
    { colour: 'brown' },
];

const round = (n) => Math.round(n * 10) / 10;

// One wire leaving the end of the cable and settling on row `index` of `count`.
// Drawn in a box 100 wide and `count` rows tall; the SVG stretches it to any
// width, so only the heights are real pixels.
export const wirePath = (index, count, rowHeight) => {
    const middle = (count * rowHeight) / 2;
    const exit = round(middle + (index - (count - 1) / 2) * 0.95);
    const row = round((index + 0.5) * rowHeight);
    return `M0 ${exit}H5C46 ${exit} 30 ${row} 84 ${row}H100`;
};
