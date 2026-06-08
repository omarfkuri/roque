// Window
// Se tiene acceso a todas las
// props de window

// DOM
// Document Object Model

// TODO es un NODO (Node)
console.log(Node)

/*
Node
	Text
	Element

Element
	HTMLElement
		HTMLDivElement
		HTMLAnchorElement
		HTMLHeadingElement
*/

const header = document.querySelector("section");

const p = header.querySelector("p");
console.log(p)

const child = document.createElement("div");
// child.type = "number"

p.prepend(child)

setTimeout(() => {


	p.remove()


}, 2000)


/*

HTMLDocument: {
	
	HTMLHeadElement: {
	...HTMLMetaElement
	}
	
	HTMLBodyElement: {
		
		HTMLHeaderElement,
		HTMLMainElement,
		HTMLFooterElement,

	}

}

*/