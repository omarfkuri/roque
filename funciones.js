
// Función con nombre
function suma(a, b)
{
	return a + b;
}

// Función anónima
const resta = function(a, b)
{
	return a - b;
};

// Función anónima una expresión
const mult = (a, b) => a * b;

// Función anónima
const div = (a, b) =>
{
	if (b == 0)
		return 0;

	return a / b;
};

const califs = [9, 9, 9, 6, 7, 5];

const x = califs.find((n) => n == 5);
console.log(x)

const califCadena = califs.map((n) => {
	
	return n.toString();
});
console.log(califCadena)

