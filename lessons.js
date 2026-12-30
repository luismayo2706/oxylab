window.OXYLAB_TRACKS = [
  {
    "id": "js",
    "name": "JavaScript",
    "icon": "JS",
    "color": "#f7d35c",
    "desc": "La base de la web"
  },
  {
    "id": "py",
    "name": "Python",
    "icon": "Py",
    "color": "#5AD7FF",
    "desc": "Claro y potente"
  },
  {
    "id": "ts",
    "name": "TypeScript",
    "icon": "TS",
    "color": "#6ea8ff",
    "desc": "JavaScript con tipos"
  },
  {
    "id": "java",
    "name": "Java",
    "icon": "Ja",
    "color": "#ff9b7a",
    "desc": "Clases y objetos"
  },
  {
    "id": "csharp",
    "name": "C#",
    "icon": "C#",
    "color": "#b59bff",
    "desc": "Apps y juegos"
  },
  {
    "id": "go",
    "name": "Go",
    "icon": "Go",
    "color": "#7fe7ff",
    "desc": "Simple y rápido"
  },
  {
    "id": "php",
    "name": "PHP",
    "icon": "PHP",
    "color": "#aeb8ff",
    "desc": "Web del lado servidor"
  },
  {
    "id": "ruby",
    "name": "Ruby",
    "icon": "Rb",
    "color": "#ff7f9a",
    "desc": "Elegante y expresivo"
  },
  {
    "id": "git",
    "name": "Git & GitHub",
    "icon": "Git",
    "color": "#ffb07a",
    "desc": "Control de versiones"
  },
  {
    "id": "alg",
    "name": "Algoritmos",
    "icon": "Alg",
    "color": "#ffd37a",
    "desc": "Lógica y diagramas de flujo"
  }
];

window.OXYLAB_LESSONS = {
  "js": [
    {
      "id": "js-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Tu primer programa.",
      "xp": 10,
      "content": "<h3>Hola mundo</h3><p>Usa <code>console.log()</code>.</p><pre>console.log(\"Hola\");</pre>",
      "task": "Muestra: <code>Hola mundo</code>",
      "starter": "// escribe tu código\n",
      "hints": [
        "Usa console.log(\"...\")"
      ],
      "solution": "console.log(\"Hola mundo\");",
      "tests": [
        {
          "name": "Salida correcta",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Imprime: Hola mundo"
        }
      ]
    },
    {
      "id": "js-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Muestra otro texto.",
      "xp": 10,
      "content": "<h3>Texto</h3><p>Cualquier texto entre comillas.</p>",
      "task": "Muestra: <code>Mi nombre es Oxylab</code>",
      "starter": "// imprime\n",
      "hints": [
        "console.log(...)"
      ],
      "solution": "console.log(\"Mi nombre es Oxylab\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ]
    },
    {
      "id": "js-3",
      "module": "Módulo 2 · Variables",
      "title": "Crea una variable",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>let nombre = \"Ana\";\nconsole.log(nombre);</pre>",
      "task": "Crea <code>nombre</code> = <code>\"Luis\"</code> y muéstrala.",
      "starter": "// variable\n",
      "hints": [
        "let nombre = \"Luis\";",
        "console.log(nombre);"
      ],
      "solution": "let nombre = \"Luis\";\nconsole.log(nombre);",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Imprime nombre."
        }
      ]
    },
    {
      "id": "js-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>let ciudad = \"Lima\";\nconsole.log(ciudad);</pre>",
      "task": "Crea <code>ciudad</code> = <code>\"México\"</code> y muéstrala.",
      "starter": "// variable\n",
      "hints": [
        "let ciudad = \"México\";"
      ],
      "solution": "let ciudad = \"México\";\nconsole.log(ciudad);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "Imprime México."
        }
      ]
    },
    {
      "id": "js-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3><pre>let color = \"rojo\";\ncolor = \"azul\";\nconsole.log(color);</pre>",
      "task": "Crea <code>color</code>=\"rojo\", cámbialo a \"verde\" y muéstralo.",
      "starter": "let color = \"rojo\";\n// cambia\n",
      "hints": [
        "color = \"verde\";"
      ],
      "solution": "let color = \"rojo\";\ncolor = \"verde\";\nconsole.log(color);",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "Imprime verde."
        }
      ]
    },
    {
      "id": "js-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Usa dos valores.",
      "xp": 15,
      "content": "<h3>Dos variables</h3><pre>let nombre = \"Ana\";\nlet edad = 20;</pre>",
      "task": "Crea nombre=\"Ana\" y edad=20, muestra ambos.",
      "starter": "// dos variables\n",
      "hints": [
        "dos console.log"
      ],
      "solution": "let nombre = \"Ana\";\nlet edad = 20;\nconsole.log(nombre);\nconsole.log(edad);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ]
    },
    {
      "id": "js-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatena.",
      "xp": 15,
      "content": "<h3>Concatenar</h3><pre>console.log(\"Hola \" + nombre);</pre>",
      "task": "Con nombre=\"Oxy\" muestra <code>Hola Oxy</code>.",
      "starter": "let nombre = \"Oxy\";\n// muestra saludo\n",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "let nombre = \"Oxy\";\nconsole.log(\"Hola \" + nombre);",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Une texto."
        }
      ]
    },
    {
      "id": "js-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "Números.",
      "xp": 15,
      "content": "<h3>Número</h3><pre>let puntos = 100;</pre>",
      "task": "Crea puntos=50 y muéstralo.",
      "starter": "// número\n",
      "hints": [
        "let puntos = 50;"
      ],
      "solution": "let puntos = 50;\nconsole.log(puntos);",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ]
    },
    {
      "id": "js-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma números.",
      "xp": 15,
      "content": "<h3>Suma</h3><pre>let total = 7 + 3;</pre>",
      "task": "total = 7 + 3, muéstralo.",
      "starter": "// suma\n",
      "hints": [
        "7 + 3"
      ],
      "solution": "let total = 7 + 3;\nconsole.log(total);",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ]
    },
    {
      "id": "js-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3><pre>let r = 6 * 8;</pre>",
      "task": "resultado = 6 * 8, muéstralo.",
      "starter": "// multiplica\n",
      "hints": [
        "6 * 8"
      ],
      "solution": "let resultado = 6 * 8;\nconsole.log(resultado);",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ]
    },
    {
      "id": "js-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera variables.",
      "xp": 20,
      "content": "<h3>Operar</h3><pre>let suma = a + b;</pre>",
      "task": "a=10,b=5, muestra suma.",
      "starter": "let a = 10;\nlet b = 5;\n// suma\n",
      "hints": [
        "a + b"
      ],
      "solution": "let a = 10;\nlet b = 5;\nlet suma = a + b;\nconsole.log(suma);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "js-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>const</h3><p>Valor que no cambia.</p><pre>const PI = 3.14;</pre>",
      "task": "Crea const PAIS = \"México\" y muéstrala.",
      "starter": "// constante\n",
      "hints": [
        "const PAIS = \"México\";"
      ],
      "solution": "const PAIS = \"México\";\nconsole.log(PAIS);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ]
    },
    {
      "id": "js-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "const con número.",
      "xp": 20,
      "content": "<h3>Const numérica</h3><pre>const DIAS = 7;</pre>",
      "task": "Crea const DIAS_SEMANA = 7 y muéstrala.",
      "starter": "// constante\n",
      "hints": [
        "const DIAS_SEMANA = 7;"
      ],
      "solution": "const DIAS_SEMANA = 7;\nconsole.log(DIAS_SEMANA);",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ]
    },
    {
      "id": "js-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa const para calcular.",
      "xp": 20,
      "content": "<h3>Calcular</h3><pre>const HORA = 60;\nlet m = 2 * HORA;</pre>",
      "task": "const HORA=60; calcula minutos en 3 horas.",
      "starter": "const HORA = 60;\n// calcula\n",
      "hints": [
        "3 * HORA"
      ],
      "solution": "const HORA = 60;\nlet minutos = 3 * HORA;\nconsole.log(minutos);",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ]
    },
    {
      "id": "js-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3><pre>const APP = \"Oxylab\";</pre>",
      "task": "const APP=\"Oxylab\" muestra \"Bienvenido a Oxylab\".",
      "starter": "// combina\n",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "const APP = \"Oxylab\";\nconsole.log(\"Bienvenido a \" + APP);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ]
    },
    {
      "id": "js-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias constantes.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "Crea MONEDA=\"MXN\" y PAIS=\"México\"; muestra PAIS.",
      "starter": "// constantes\n",
      "hints": [
        "const PAIS"
      ],
      "solution": "const MONEDA = \"MXN\";\nconst PAIS = \"México\";\nconsole.log(PAIS);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ]
    },
    {
      "id": "js-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina ambos.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\", muestra \"Hola Luis\".",
      "starter": "// combina\n",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "const SALUDO = \"Hola\";\nlet nombre = \"Luis\";\nconsole.log(SALUDO + \" \" + nombre);",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ]
    },
    {
      "id": "js-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3><pre>puntos = puntos + 5;</pre>",
      "task": "puntos=10, súmale 5 y muestra.",
      "starter": "let puntos = 10;\n// suma 5\n",
      "hints": [
        "puntos + 5"
      ],
      "solution": "let puntos = 10;\npuntos = puntos + 5;\nconsole.log(puntos);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "js-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto práctico.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "const PRECIO=20, let cantidad=3, muestra total.",
      "starter": "// total\n",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "const PRECIO = 20;\nlet cantidad = 3;\nlet total = PRECIO * cantidad;\nconsole.log(total);",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ]
    },
    {
      "id": "js-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, muestra \"Oxylab tiene 20 lecciones\".",
      "starter": "// reto final\n",
      "hints": [
        "mensaje completo"
      ],
      "solution": "const APP = \"Oxylab\";\nlet lecciones = 20;\nlet mensaje = APP + \" tiene \" + lecciones + \" lecciones\";\nconsole.log(mensaje);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ]
    },
    {
      "id": "js-21",
      "module": "Módulo 5 · Condicionales",
      "title": "Si es mayor",
      "sub": "Usa if.",
      "xp": 15,
      "content": "<h3>if</h3><p>Ejecuta código solo si se cumple una condición.</p>",
      "task": "Si edad=20 muestra <code>Mayor</code>.",
      "starter": "let edad = 20;\n// if\n",
      "hints": [
        "if (edad >= 18)"
      ],
      "solution": "let edad = 20;\nif (edad >= 18) {\n  console.log(\"Mayor\");\n}",
      "tests": [
        {
          "name": "Mayor",
          "type": "output",
          "expected": "Mayor",
          "hint": "Imprime Mayor"
        }
      ]
    },
    {
      "id": "js-22",
      "module": "Módulo 5 · Condicionales",
      "title": "Si / si no",
      "sub": "Dos caminos.",
      "xp": 15,
      "content": "<h3>if/else</h3>",
      "task": "Si puntos=3 muestra <code>Pierdes</code> (condición >=5).",
      "starter": "let puntos = 3;\n// if else\n",
      "hints": [
        "else"
      ],
      "solution": "let puntos = 3;\nif (puntos >= 5) {\n  console.log(\"Ganas\");\n} else {\n  console.log(\"Pierdes\");\n}",
      "tests": [
        {
          "name": "Pierdes",
          "type": "output",
          "expected": "Pierdes",
          "hint": "3 no es >=5"
        }
      ]
    },
    {
      "id": "js-23",
      "module": "Módulo 5 · Condicionales",
      "title": "Comparar textos",
      "sub": "Igualdad.",
      "xp": 15,
      "content": "<h3>Comparar</h3>",
      "task": "Si nombre es \"Oxy\" muestra <code>Hola Oxy</code>.",
      "starter": "let nombre = \"Oxy\";\n// compara\n",
      "hints": [
        "nombre === \"Oxy\""
      ],
      "solution": "let nombre = \"Oxy\";\nif (nombre === \"Oxy\") {\n  console.log(\"Hola Oxy\");\n}",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Compara nombre"
        }
      ]
    },
    {
      "id": "js-24",
      "module": "Módulo 5 · Condicionales",
      "title": "Constante como límite",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>Umbral</h3>",
      "task": "const MIN=10; let valor=12; si valor>=MIN muestra <code>OK</code>.",
      "starter": "const MIN = 10;\nlet valor = 12;\n// if\n",
      "hints": [
        "valor >= MIN"
      ],
      "solution": "const MIN = 10;\nlet valor = 12;\nif (valor >= MIN) {\n  console.log(\"OK\");\n}",
      "tests": [
        {
          "name": "OK",
          "type": "output",
          "expected": "OK",
          "hint": "OK"
        }
      ]
    },
    {
      "id": "js-25",
      "module": "Módulo 5 · Condicionales",
      "title": "Nota aprobada",
      "sub": "Reto.",
      "xp": 20,
      "content": "<h3>Reto</h3>",
      "task": "nota=45, si >=60 muestra Aprobado si no Reprobado.",
      "starter": "let nota = 45;\n// decision\n",
      "hints": [
        "else"
      ],
      "solution": "let nota = 45;\nif (nota >= 60) {\n  console.log(\"Aprobado\");\n} else {\n  console.log(\"Reprobado\");\n}",
      "tests": [
        {
          "name": "Reprobado",
          "type": "output",
          "expected": "Reprobado",
          "hint": "45 es menor a 60"
        }
      ]
    },
    {
      "id": "js-26",
      "module": "Módulo 6 · Bucles",
      "title": "Contar al 3",
      "sub": "for básico.",
      "xp": 15,
      "content": "<h3>for</h3>",
      "task": "Muestra 1,2,3.",
      "starter": "// bucle\n",
      "hints": [
        "for",
        "i <= 3"
      ],
      "solution": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
      "tests": [
        {
          "name": "1-3",
          "type": "output",
          "expected": "1\n2\n3",
          "hint": "1 2 3"
        }
      ]
    },
    {
      "id": "js-27",
      "module": "Módulo 6 · Bucles",
      "title": "Contar al 5",
      "sub": "Más repeticiones.",
      "xp": 15,
      "content": "<h3>for</h3>",
      "task": "Muestra números del 1 al 5.",
      "starter": "// bucle\n",
      "hints": [
        "i <= 5"
      ],
      "solution": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
      "tests": [
        {
          "name": "1-5",
          "type": "output",
          "expected": "1\n2\n3\n4\n5",
          "hint": "1 a 5"
        }
      ]
    },
    {
      "id": "js-28",
      "module": "Módulo 6 · Bucles",
      "title": "Tabla del 2",
      "sub": "Bucle práctico.",
      "xp": 20,
      "content": "<h3>Tabla</h3>",
      "task": "Muestra 2,4,6,8,10.",
      "starter": "// tabla\n",
      "hints": [
        "i * 2"
      ],
      "solution": "for (let i = 1; i <= 5; i++) {\n  console.log(i * 2);\n}",
      "tests": [
        {
          "name": "Tabla",
          "type": "output",
          "expected": "2\n4\n6\n8\n10",
          "hint": "2 4 6 8 10"
        }
      ]
    },
    {
      "id": "js-29",
      "module": "Módulo 6 · Bucles",
      "title": "Suma acumulada",
      "sub": "Acumulador.",
      "xp": 20,
      "content": "<h3>Acumulador</h3>",
      "task": "Suma 1 al 5 y muestra 15.",
      "starter": "let suma = 0;\n// bucle\n",
      "hints": [
        "suma = suma + i"
      ],
      "solution": "let suma = 0;\nfor (let i = 1; i <= 5; i++) {\n  suma = suma + i;\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15"
        }
      ]
    },
    {
      "id": "js-30",
      "module": "Módulo 6 · Bucles",
      "title": "while",
      "sub": "Otro bucle.",
      "xp": 20,
      "content": "<h3>while</h3>",
      "task": "Muestra 1,2,3 con while.",
      "starter": "let i = 1;\n// while\n",
      "hints": [
        "while"
      ],
      "solution": "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i = i + 1;\n}",
      "tests": [
        {
          "name": "1-3",
          "type": "output",
          "expected": "1\n2\n3",
          "hint": "1 2 3"
        }
      ]
    },
    {
      "id": "js-31",
      "module": "Módulo 7 · Funciones",
      "title": "Tu primera función",
      "sub": "Reutiliza código.",
      "xp": 20,
      "content": "<h3>Función</h3>",
      "task": "Crea función saludar que muestre <code>Hola</code> y llámala.",
      "starter": "// función\n",
      "hints": [
        "function saludar"
      ],
      "solution": "function saludar() {\n  console.log(\"Hola\");\n}\nsaludar();",
      "tests": [
        {
          "name": "Hola",
          "type": "output",
          "expected": "Hola",
          "hint": "Llama saludar()"
        }
      ]
    },
    {
      "id": "js-32",
      "module": "Módulo 7 · Funciones",
      "title": "Función con parámetro",
      "sub": "Recibe datos.",
      "xp": 20,
      "content": "<h3>Parámetro</h3>",
      "task": "Saluda a <code>Ana</code>.",
      "starter": "// función\n",
      "hints": [
        "nombre"
      ],
      "solution": "function saludar(nombre) {\n  console.log(\"Hola \" + nombre);\n}\nsaludar(\"Ana\");",
      "tests": [
        {
          "name": "Hola Ana",
          "type": "output",
          "expected": "Hola Ana",
          "hint": "Hola Ana"
        }
      ]
    },
    {
      "id": "js-33",
      "module": "Módulo 7 · Funciones",
      "title": "Retornar valor",
      "sub": "return.",
      "xp": 20,
      "content": "<h3>return</h3>",
      "task": "Función doble que devuelva 10 para entrada 5.",
      "starter": "// función\n",
      "hints": [
        "return"
      ],
      "solution": "function doble(n) {\n  return n * 2;\n}\nconsole.log(doble(5));",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    },
    {
      "id": "js-34",
      "module": "Módulo 7 · Funciones",
      "title": "Sumar con función",
      "sub": "Dos parámetros.",
      "xp": 25,
      "content": "<h3>Dos parámetros</h3>",
      "task": "Función sumar(a,b) que muestre 7 para 3 y 4.",
      "starter": "// función\n",
      "hints": [
        "sumar"
      ],
      "solution": "function sumar(a, b) {\n  return a + b;\n}\nconsole.log(sumar(3, 4));",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7"
        }
      ]
    },
    {
      "id": "js-35",
      "module": "Módulo 7 · Funciones",
      "title": "Función con constante",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Combina</h3>",
      "task": "const IVA=0.16; función total(precio) devuelve 116 para 100.",
      "starter": "const IVA = 0.16;\n// función\n",
      "hints": [
        "return"
      ],
      "solution": "const IVA = 0.16;\nfunction total(precio) {\n  return precio + precio * IVA;\n}\nconsole.log(total(100));",
      "tests": [
        {
          "name": "116",
          "type": "output",
          "expected": "116",
          "hint": "116"
        }
      ]
    },
    {
      "id": "js-36",
      "module": "Módulo 8 · Arrays",
      "title": "Tu primer array",
      "sub": "Lista de valores.",
      "xp": 15,
      "content": "<h3>Array</h3>",
      "task": "Crea array con \"rojo\",\"azul\" y muestra el primero.",
      "starter": "// array\n",
      "hints": [
        "[0]"
      ],
      "solution": "let colores = [\"rojo\", \"azul\"];\nconsole.log(colores[0]);",
      "tests": [
        {
          "name": "rojo",
          "type": "output",
          "expected": "rojo",
          "hint": "índice 0"
        }
      ]
    },
    {
      "id": "js-37",
      "module": "Módulo 8 · Arrays",
      "title": "Segundo elemento",
      "sub": "Índices.",
      "xp": 15,
      "content": "<h3>Índice</h3>",
      "task": "Del array [\"a\",\"b\",\"c\"] muestra <code>b</code>.",
      "starter": "let letras = [\"a\", \"b\", \"c\"];\n// muestra b\n",
      "hints": [
        "letras[1]"
      ],
      "solution": "let letras = [\"a\", \"b\", \"c\"];\nconsole.log(letras[1]);",
      "tests": [
        {
          "name": "b",
          "type": "output",
          "expected": "b",
          "hint": "índice 1"
        }
      ]
    },
    {
      "id": "js-38",
      "module": "Módulo 8 · Arrays",
      "title": "Longitud",
      "sub": "length.",
      "xp": 15,
      "content": "<h3>length</h3>",
      "task": "Muestra la longitud de [10,20,30,40].",
      "starter": "let nums = [10,20,30,40];\n// length\n",
      "hints": [
        ".length"
      ],
      "solution": "let nums = [10,20,30,40];\nconsole.log(nums.length);",
      "tests": [
        {
          "name": "4",
          "type": "output",
          "expected": "4",
          "hint": "4 elementos"
        }
      ]
    },
    {
      "id": "js-39",
      "module": "Módulo 8 · Arrays",
      "title": "Recorrer array",
      "sub": "for + array.",
      "xp": 20,
      "content": "<h3>Recorrer</h3>",
      "task": "Muestra cada elemento de [\"Ana\",\"Luis\",\"Oxy\"].",
      "starter": "let nombres = [\"Ana\", \"Luis\", \"Oxy\"];\n// for\n",
      "hints": [
        "nombres.length"
      ],
      "solution": "let nombres = [\"Ana\", \"Luis\", \"Oxy\"];\nfor (let i = 0; i < nombres.length; i++) {\n  console.log(nombres[i]);\n}",
      "tests": [
        {
          "name": "Nombres",
          "type": "output",
          "expected": "Ana\nLuis\nOxy",
          "hint": "3 nombres"
        }
      ]
    },
    {
      "id": "js-40",
      "module": "Módulo 8 · Arrays",
      "title": "Suma de array",
      "sub": "Acumula.",
      "xp": 25,
      "content": "<h3>Suma</h3>",
      "task": "Suma los valores de [1,2,3,4] y muestra 10.",
      "starter": "let nums = [1,2,3,4];\nlet suma = 0;\n// suma\n",
      "hints": [
        "suma\\s*[+=]"
      ],
      "solution": "let nums = [1,2,3,4];\nlet suma = 0;\nfor (let i = 0; i < nums.length; i++) {\n  suma = suma + nums[i];\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    }
  ],
  "py": [
    {
      "id": "py-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer programa.",
      "xp": 10,
      "content": "<h3>print()</h3><pre>print(\"Hola\")</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "# código\n",
      "hints": [
        "print(\"Hola mundo\")"
      ],
      "solution": "print(\"Hola mundo\")",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ]
    },
    {
      "id": "py-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Otro texto.",
      "xp": 10,
      "content": "<h3>Texto</h3><pre>print(\"Ana\")</pre>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "# imprime\n",
      "hints": [
        "print(...)"
      ],
      "solution": "print(\"Mi nombre es Oxylab\")",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ]
    },
    {
      "id": "py-3",
      "module": "Módulo 2 · Variables",
      "title": "Crea una variable",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>nombre = \"Ana\"\nprint(nombre)</pre>",
      "task": "Crea nombre = \"Luis\" y muéstralo.",
      "starter": "# variable\n",
      "hints": [
        "nombre = \"Luis\""
      ],
      "solution": "nombre = \"Luis\"\nprint(nombre)",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ]
    },
    {
      "id": "py-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>ciudad = \"Lima\"</pre>",
      "task": "Crea ciudad = \"México\" y muéstrala.",
      "starter": "# ciudad\n",
      "hints": [
        "ciudad = \"México\""
      ],
      "solution": "ciudad = \"México\"\nprint(ciudad)",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ]
    },
    {
      "id": "py-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3><pre>color = \"rojo\"\ncolor = \"azul\"</pre>",
      "task": "color=\"rojo\", cámbialo a \"verde\" y muéstralo.",
      "starter": "color = \"rojo\"\n# cambia\n",
      "hints": [
        "color = \"verde\""
      ],
      "solution": "color = \"rojo\"\ncolor = \"verde\"\nprint(color)",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ]
    },
    {
      "id": "py-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Dos valores.",
      "xp": 15,
      "content": "<h3>Dos variables</h3><pre>nombre = \"Ana\"\nedad = 20</pre>",
      "task": "nombre=\"Ana\", edad=20, muestra ambos.",
      "starter": "# dos variables\n",
      "hints": [
        "print(nombre)",
        "print(edad)"
      ],
      "solution": "nombre = \"Ana\"\nedad = 20\nprint(nombre)\nprint(edad)",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ]
    },
    {
      "id": "py-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatenación.",
      "xp": 15,
      "content": "<h3>Concatenar</h3><pre>print(\"Hola \" + nombre)</pre>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "nombre = \"Oxy\"\n# saludo\n",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "nombre = \"Oxy\"\nprint(\"Hola \" + nombre)",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ]
    },
    {
      "id": "py-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "Números.",
      "xp": 15,
      "content": "<h3>Número</h3><pre>puntos = 100</pre>",
      "task": "puntos=50, muéstralo.",
      "starter": "# numero\n",
      "hints": [
        "puntos = 50"
      ],
      "solution": "puntos = 50\nprint(puntos)",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ]
    },
    {
      "id": "py-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3><pre>total = 7 + 3</pre>",
      "task": "total = 7 + 3, muéstralo.",
      "starter": "# suma\n",
      "hints": [
        "7 + 3"
      ],
      "solution": "total = 7 + 3\nprint(total)",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ]
    },
    {
      "id": "py-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3><pre>resultado = 6 * 8</pre>",
      "task": "resultado = 6 * 8, muéstralo.",
      "starter": "# mult\n",
      "hints": [
        "6 * 8"
      ],
      "solution": "resultado = 6 * 8\nprint(resultado)",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ]
    },
    {
      "id": "py-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera variables.",
      "xp": 20,
      "content": "<h3>Operar</h3><pre>suma = a + b</pre>",
      "task": "a=10,b=5, muestra suma.",
      "starter": "a = 10\nb = 5\n# suma\n",
      "hints": [
        "a + b"
      ],
      "solution": "a = 10\nb = 5\nsuma = a + b\nprint(suma)",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "py-12",
      "module": "Módulo 3 · Constantes",
      "title": "Constante por convención",
      "sub": "MAYÚSCULAS en Python.",
      "xp": 20,
      "content": "<h3>Constante</h3><p>En Python se usa MAYÚSCULAS por convención.</p><pre>PAIS = \"México\"</pre>",
      "task": "Crea PAIS = \"México\" y muéstralo.",
      "starter": "# constante\n",
      "hints": [
        "PAIS = \"México\""
      ],
      "solution": "PAIS = \"México\"\nprint(PAIS)",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ]
    },
    {
      "id": "py-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "MAYÚSCULAS.",
      "xp": 20,
      "content": "<h3>Constante</h3><pre>DIAS_SEMANA = 7</pre>",
      "task": "Crea DIAS_SEMANA = 7 y muéstrala.",
      "starter": "# constante\n",
      "hints": [
        "DIAS_SEMANA = 7"
      ],
      "solution": "DIAS_SEMANA = 7\nprint(DIAS_SEMANA)",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ]
    },
    {
      "id": "py-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa constante.",
      "xp": 20,
      "content": "<h3>Calcular</h3><pre>HORA = 60</pre>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "HORA = 60\n# calcula\n",
      "hints": [
        "3 * HORA"
      ],
      "solution": "HORA = 60\nminutos = 3 * HORA\nprint(minutos)",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ]
    },
    {
      "id": "py-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3><pre>APP = \"Oxylab\"</pre>",
      "task": "APP=\"Oxylab\", muestra \"Bienvenido a Oxylab\".",
      "starter": "# combina\n",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "APP = \"Oxylab\"\nprint(\"Bienvenido a \" + APP)",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ]
    },
    {
      "id": "py-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos constantes</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\", muestra PAIS.",
      "starter": "# constantes\n",
      "hints": [
        "PAIS"
      ],
      "solution": "MONEDA = \"MXN\"\nPAIS = \"México\"\nprint(PAIS)",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ]
    },
    {
      "id": "py-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Combinar</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\", muestra \"Hola Luis\".",
      "starter": "# combina\n",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "SALUDO = \"Hola\"\nnombre = \"Luis\"\nprint(SALUDO + \" \" + nombre)",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ]
    },
    {
      "id": "py-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos=10, súmale 5, muestra.",
      "starter": "puntos = 10\n# suma\n",
      "hints": [
        "puntos + 5"
      ],
      "solution": "puntos = 10\npuntos = puntos + 5\nprint(puntos)",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "py-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, muestra total.",
      "starter": "# total\n",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "PRECIO = 20\ncantidad = 3\ntotal = PRECIO * cantidad\nprint(total)",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ]
    },
    {
      "id": "py-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, muestra \"Oxylab tiene 20 lecciones\".",
      "starter": "# reto final\n",
      "hints": [
        "mensaje"
      ],
      "solution": "APP = \"Oxylab\"\nlecciones = 20\nmensaje = APP + \" tiene \" + str(lecciones) + \" lecciones\"\nprint(mensaje)",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ]
    }
  ],
  "ts": [
    {
      "id": "ts-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "TypeScript es JS con tipos.",
      "xp": 10,
      "content": "<h3>TypeScript</h3><pre>console.log(\"Hola\");</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "// código TS\n",
      "hints": [
        "console.log(\"Hola mundo\");"
      ],
      "solution": "console.log(\"Hola mundo\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ]
    },
    {
      "id": "ts-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "// imprime\n",
      "hints": [
        "console.log(...)"
      ],
      "solution": "console.log(\"Mi nombre es Oxylab\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ]
    },
    {
      "id": "ts-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable con tipo",
      "sub": "Tipa texto.",
      "xp": 10,
      "content": "<h3>Tipo string</h3><pre>let nombre: string = \"Ana\";</pre>",
      "task": "Crea nombre: string = \"Luis\" y muéstralo.",
      "starter": "// variable tipada\n",
      "hints": [
        "let nombre: string = \"Luis\";"
      ],
      "solution": "let nombre: string = \"Luis\";\nconsole.log(nombre);",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ]
    },
    {
      "id": "ts-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otro string.",
      "xp": 10,
      "content": "<h3>String</h3>",
      "task": "ciudad: string = \"México\", muéstrala.",
      "starter": "// variable\n",
      "hints": [
        "let ciudad: string"
      ],
      "solution": "let ciudad: string = \"México\";\nconsole.log(ciudad);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ]
    },
    {
      "id": "ts-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3>",
      "task": "color: string=\"rojo\", cámbialo a \"verde\".",
      "starter": "let color: string = \"rojo\";\n// cambia\n",
      "hints": [
        "color = \"verde\";"
      ],
      "solution": "let color: string = \"rojo\";\ncolor = \"verde\";\nconsole.log(color);",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ]
    },
    {
      "id": "ts-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "String y number.",
      "xp": 15,
      "content": "<h3>Dos tipos</h3>",
      "task": "nombre string \"Ana\", edad number 20, muestra ambos.",
      "starter": "// dos variables\n",
      "hints": [
        "edad: number"
      ],
      "solution": "let nombre: string = \"Ana\";\nlet edad: number = 20;\nconsole.log(nombre);\nconsole.log(edad);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ]
    },
    {
      "id": "ts-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatena.",
      "xp": 15,
      "content": "<h3>Concatenar</h3>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "let nombre: string = \"Oxy\";\n// saludo\n",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "let nombre: string = \"Oxy\";\nconsole.log(\"Hola \" + nombre);",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ]
    },
    {
      "id": "ts-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "number.",
      "xp": 15,
      "content": "<h3>number</h3>",
      "task": "puntos: number = 50, muéstralo.",
      "starter": "// number\n",
      "hints": [
        "let puntos: number"
      ],
      "solution": "let puntos: number = 50;\nconsole.log(puntos);",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ]
    },
    {
      "id": "ts-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma tipada.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "total: number = 7 + 3, muéstralo.",
      "starter": "// suma\n",
      "hints": [
        "7 + 3"
      ],
      "solution": "let total: number = 7 + 3;\nconsole.log(total);",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ]
    },
    {
      "id": "ts-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "resultado: number = 6 * 8.",
      "starter": "// mult\n",
      "hints": [
        "6 * 8"
      ],
      "solution": "let resultado: number = 6 * 8;\nconsole.log(resultado);",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ]
    },
    {
      "id": "ts-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "a:number=10,b:number=5, muestra suma.",
      "starter": "let a: number = 10;\nlet b: number = 5;\n// suma\n",
      "hints": [
        "a + b"
      ],
      "solution": "let a: number = 10;\nlet b: number = 5;\nlet suma: number = a + b;\nconsole.log(suma);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "ts-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "const tipada.",
      "xp": 20,
      "content": "<h3>const</h3><pre>const PAIS: string = \"México\";</pre>",
      "task": "const PAIS: string = \"México\" y muéstrala.",
      "starter": "// constante\n",
      "hints": [
        "const PAIS: string"
      ],
      "solution": "const PAIS: string = \"México\";\nconsole.log(PAIS);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ]
    },
    {
      "id": "ts-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "const number.",
      "xp": 20,
      "content": "<h3>const number</h3>",
      "task": "const DIAS_SEMANA: number = 7.",
      "starter": "// constante\n",
      "hints": [
        "const DIAS_SEMANA: number"
      ],
      "solution": "const DIAS_SEMANA: number = 7;\nconsole.log(DIAS_SEMANA);",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ]
    },
    {
      "id": "ts-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA:number=60, minutos en 3 horas.",
      "starter": "const HORA: number = 60;\n// calcula\n",
      "hints": [
        "3 * HORA"
      ],
      "solution": "const HORA: number = 60;\nlet minutos: number = 3 * HORA;\nconsole.log(minutos);",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ]
    },
    {
      "id": "ts-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP:string=\"Oxylab\" muestra \"Bienvenido a Oxylab\".",
      "starter": "// combina\n",
      "hints": [
        "APP"
      ],
      "solution": "const APP: string = \"Oxylab\";\nconsole.log(\"Bienvenido a \" + APP);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ]
    },
    {
      "id": "ts-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\", muestra PAIS.",
      "starter": "// constantes\n",
      "hints": [
        "const PAIS"
      ],
      "solution": "const MONEDA: string = \"MXN\";\nconst PAIS: string = \"México\";\nconsole.log(PAIS);",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ]
    },
    {
      "id": "ts-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\", muestra \"Hola Luis\".",
      "starter": "// combina\n",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "const SALUDO: string = \"Hola\";\nlet nombre: string = \"Luis\";\nconsole.log(SALUDO + \" \" + nombre);",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ]
    },
    {
      "id": "ts-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos:number=10, súmale 5.",
      "starter": "let puntos: number = 10;\n// suma\n",
      "hints": [
        "puntos + 5"
      ],
      "solution": "let puntos: number = 10;\npuntos = puntos + 5;\nconsole.log(puntos);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ]
    },
    {
      "id": "ts-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, total.",
      "starter": "// total\n",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "const PRECIO: number = 20;\nlet cantidad: number = 3;\nlet total: number = PRECIO * cantidad;\nconsole.log(total);",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ]
    },
    {
      "id": "ts-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, muestra mensaje completo.",
      "starter": "// reto final\n",
      "hints": [
        "mensaje"
      ],
      "solution": "const APP: string = \"Oxylab\";\nlet lecciones: number = 20;\nlet mensaje: string = APP + \" tiene \" + lecciones + \" lecciones\";\nconsole.log(mensaje);",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ]
    },
    {
      "id": "ts-21",
      "module": "Módulo 5 · Condicionales",
      "title": "If con tipos",
      "sub": "Decisión tipada.",
      "xp": 15,
      "content": "<h3>if</h3><p>Las condiciones funcionan igual, con tipos.</p>",
      "task": "edad:number=20; si >=18 muestra <code>Mayor</code>.",
      "starter": "let edad: number = 20;\n// if\n",
      "hints": [
        "if"
      ],
      "solution": "let edad: number = 20;\nif (edad >= 18) {\n  console.log(\"Mayor\");\n}",
      "tests": [
        {
          "name": "Mayor",
          "type": "output",
          "expected": "Mayor",
          "hint": "Mayor"
        }
      ]
    },
    {
      "id": "ts-22",
      "module": "Módulo 5 · Condicionales",
      "title": "If / else",
      "sub": "Dos caminos.",
      "xp": 15,
      "content": "<h3>if/else</h3>",
      "task": "puntos:number=3; si >=5 Ganas si no Pierdes.",
      "starter": "let puntos: number = 3;\n// if else\n",
      "hints": [
        "else"
      ],
      "solution": "let puntos: number = 3;\nif (puntos >= 5) {\n  console.log(\"Ganas\");\n} else {\n  console.log(\"Pierdes\");\n}",
      "tests": [
        {
          "name": "Pierdes",
          "type": "output",
          "expected": "Pierdes",
          "hint": "Pierdes"
        }
      ]
    },
    {
      "id": "ts-23",
      "module": "Módulo 5 · Condicionales",
      "title": "Comparar string",
      "sub": "Igualdad.",
      "xp": 15,
      "content": "<h3>Comparar</h3>",
      "task": "nombre:string=\"Oxy\"; si es Oxy muestra Hola Oxy.",
      "starter": "let nombre: string = \"Oxy\";\n// compara\n",
      "hints": [
        "=== \"Oxy\""
      ],
      "solution": "let nombre: string = \"Oxy\";\nif (nombre === \"Oxy\") {\n  console.log(\"Hola Oxy\");\n}",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy"
        }
      ]
    },
    {
      "id": "ts-24",
      "module": "Módulo 5 · Condicionales",
      "title": "Constante límite",
      "sub": "const.",
      "xp": 20,
      "content": "<h3>Umbral</h3>",
      "task": "const MIN:number=10; valor:number=12; si >=MIN muestra OK.",
      "starter": "const MIN: number = 10;\nlet valor: number = 12;\n// if\n",
      "hints": [
        "MIN"
      ],
      "solution": "const MIN: number = 10;\nlet valor: number = 12;\nif (valor >= MIN) {\n  console.log(\"OK\");\n}",
      "tests": [
        {
          "name": "OK",
          "type": "output",
          "expected": "OK",
          "hint": "OK"
        }
      ]
    },
    {
      "id": "ts-25",
      "module": "Módulo 5 · Condicionales",
      "title": "Aprobado/Reprobado",
      "sub": "Reto.",
      "xp": 20,
      "content": "<h3>Reto</h3>",
      "task": "nota:number=45; >=60 Aprobado si no Reprobado.",
      "starter": "let nota: number = 45;\n// decision\n",
      "hints": [
        "else"
      ],
      "solution": "let nota: number = 45;\nif (nota >= 60) {\n  console.log(\"Aprobado\");\n} else {\n  console.log(\"Reprobado\");\n}",
      "tests": [
        {
          "name": "Reprobado",
          "type": "output",
          "expected": "Reprobado",
          "hint": "Reprobado"
        }
      ]
    },
    {
      "id": "ts-26",
      "module": "Módulo 6 · Bucles",
      "title": "for 1 a 3",
      "sub": "Bucle.",
      "xp": 15,
      "content": "<h3>for</h3>",
      "task": "Muestra 1,2,3.",
      "starter": "// bucle\n",
      "hints": [
        "for"
      ],
      "solution": "for (let i: number = 1; i <= 3; i++) {\n  console.log(i);\n}",
      "tests": [
        {
          "name": "1-3",
          "type": "output",
          "expected": "1\n2\n3",
          "hint": "1 2 3"
        }
      ]
    },
    {
      "id": "ts-27",
      "module": "Módulo 6 · Bucles",
      "title": "for 1 a 5",
      "sub": "Bucle.",
      "xp": 15,
      "content": "<h3>for</h3>",
      "task": "Muestra 1 a 5.",
      "starter": "// bucle\n",
      "hints": [
        "i <= 5"
      ],
      "solution": "for (let i: number = 1; i <= 5; i++) {\n  console.log(i);\n}",
      "tests": [
        {
          "name": "1-5",
          "type": "output",
          "expected": "1\n2\n3\n4\n5",
          "hint": "1-5"
        }
      ]
    },
    {
      "id": "ts-28",
      "module": "Módulo 6 · Bucles",
      "title": "Tabla del 2",
      "sub": "Bucle.",
      "xp": 20,
      "content": "<h3>Tabla</h3>",
      "task": "Muestra 2,4,6,8,10.",
      "starter": "// tabla\n",
      "hints": [
        "i * 2"
      ],
      "solution": "for (let i: number = 1; i <= 5; i++) {\n  console.log(i * 2);\n}",
      "tests": [
        {
          "name": "Tabla",
          "type": "output",
          "expected": "2\n4\n6\n8\n10",
          "hint": "tabla"
        }
      ]
    },
    {
      "id": "ts-29",
      "module": "Módulo 6 · Bucles",
      "title": "Acumulador",
      "sub": "Suma.",
      "xp": 20,
      "content": "<h3>Acumulador</h3>",
      "task": "Suma 1..5 muestra 15.",
      "starter": "let suma: number = 0;\n// bucle\n",
      "hints": [
        "suma = suma + i"
      ],
      "solution": "let suma: number = 0;\nfor (let i: number = 1; i <= 5; i++) {\n  suma = suma + i;\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15"
        }
      ]
    },
    {
      "id": "ts-30",
      "module": "Módulo 6 · Bucles",
      "title": "while",
      "sub": "Bucle.",
      "xp": 20,
      "content": "<h3>while</h3>",
      "task": "Muestra 1,2,3 con while.",
      "starter": "let i: number = 1;\n// while\n",
      "hints": [
        "while"
      ],
      "solution": "let i: number = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i = i + 1;\n}",
      "tests": [
        {
          "name": "1-3",
          "type": "output",
          "expected": "1\n2\n3",
          "hint": "1 2 3"
        }
      ]
    },
    {
      "id": "ts-31",
      "module": "Módulo 7 · Funciones",
      "title": "Función tipada",
      "sub": "Reutiliza.",
      "xp": 20,
      "content": "<h3>Función</h3>",
      "task": "Función saludar() muestra Hola.",
      "starter": "// función\n",
      "hints": [
        "function saludar"
      ],
      "solution": "function saludar(): void {\n  console.log(\"Hola\");\n}\nsaludar();",
      "tests": [
        {
          "name": "Hola",
          "type": "output",
          "expected": "Hola",
          "hint": "Hola"
        }
      ]
    },
    {
      "id": "ts-32",
      "module": "Módulo 7 · Funciones",
      "title": "Parámetro tipado",
      "sub": "Parámetros.",
      "xp": 20,
      "content": "<h3>Parámetro</h3>",
      "task": "saludar(nombre:string) muestra Hola Ana.",
      "starter": "// función\n",
      "hints": [
        "nombre: string"
      ],
      "solution": "function saludar(nombre: string): void {\n  console.log(\"Hola \" + nombre);\n}\nsaludar(\"Ana\");",
      "tests": [
        {
          "name": "Hola Ana",
          "type": "output",
          "expected": "Hola Ana",
          "hint": "Hola Ana"
        }
      ]
    },
    {
      "id": "ts-33",
      "module": "Módulo 7 · Funciones",
      "title": "Return",
      "sub": "Devuelve valor.",
      "xp": 20,
      "content": "<h3>return</h3>",
      "task": "doble(n:number):number devuelve n*2. Muestra doble(5).",
      "starter": "// función\n",
      "hints": [
        "return"
      ],
      "solution": "function doble(n: number): number {\n  return n * 2;\n}\nconsole.log(doble(5));",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    },
    {
      "id": "ts-34",
      "module": "Módulo 7 · Funciones",
      "title": "Sumar",
      "sub": "Dos params.",
      "xp": 25,
      "content": "<h3>Sumar</h3>",
      "task": "sumar(a:number,b:number) devuelve 7 para 3,4.",
      "starter": "// función\n",
      "hints": [
        "return a + b"
      ],
      "solution": "function sumar(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(sumar(3, 4));",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7"
        }
      ]
    },
    {
      "id": "ts-35",
      "module": "Módulo 7 · Funciones",
      "title": "Función + const",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Combina</h3>",
      "task": "IVA=0.16; total(precio) muestra 116 para 100.",
      "starter": "const IVA: number = 0.16;\n// función\n",
      "hints": [
        "return"
      ],
      "solution": "const IVA: number = 0.16;\nfunction total(precio: number): number {\n  return precio + precio * IVA;\n}\nconsole.log(total(100));",
      "tests": [
        {
          "name": "116",
          "type": "output",
          "expected": "116",
          "hint": "116"
        }
      ]
    },
    {
      "id": "ts-36",
      "module": "Módulo 8 · Arrays",
      "title": "Array de strings",
      "sub": "Lista.",
      "xp": 15,
      "content": "<h3>Array</h3>",
      "task": "Array con rojo, azul; muestra el primero.",
      "starter": "// array\n",
      "hints": [
        "[0]"
      ],
      "solution": "let colores: string[] = [\"rojo\", \"azul\"];\nconsole.log(colores[0]);",
      "tests": [
        {
          "name": "rojo",
          "type": "output",
          "expected": "rojo",
          "hint": "rojo"
        }
      ]
    },
    {
      "id": "ts-37",
      "module": "Módulo 8 · Arrays",
      "title": "Índice",
      "sub": "Acceso.",
      "xp": 15,
      "content": "<h3>Índice</h3>",
      "task": "De [\"a\",\"b\",\"c\"] muestra b.",
      "starter": "let letras: string[] = [\"a\",\"b\",\"c\"];\n// muestra b\n",
      "hints": [
        "letras[1]"
      ],
      "solution": "let letras: string[] = [\"a\", \"b\", \"c\"];\nconsole.log(letras[1]);",
      "tests": [
        {
          "name": "b",
          "type": "output",
          "expected": "b",
          "hint": "b"
        }
      ]
    },
    {
      "id": "ts-38",
      "module": "Módulo 8 · Arrays",
      "title": "Length",
      "sub": "Tamaño.",
      "xp": 15,
      "content": "<h3>length</h3>",
      "task": "Muestra longitud de [10,20,30,40].",
      "starter": "let nums: number[] = [10,20,30,40];\n// length\n",
      "hints": [
        ".length"
      ],
      "solution": "let nums: number[] = [10,20,30,40];\nconsole.log(nums.length);",
      "tests": [
        {
          "name": "4",
          "type": "output",
          "expected": "4",
          "hint": "4"
        }
      ]
    },
    {
      "id": "ts-39",
      "module": "Módulo 8 · Arrays",
      "title": "Recorrer",
      "sub": "for + array.",
      "xp": 20,
      "content": "<h3>Recorrer</h3>",
      "task": "Muestra Ana,Luis,Oxy.",
      "starter": "let nombres: string[] = [\"Ana\",\"Luis\",\"Oxy\"];\n// for\n",
      "hints": [
        "nombres.length"
      ],
      "solution": "let nombres: string[] = [\"Ana\", \"Luis\", \"Oxy\"];\nfor (let i: number = 0; i < nombres.length; i++) {\n  console.log(nombres[i]);\n}",
      "tests": [
        {
          "name": "Nombres",
          "type": "output",
          "expected": "Ana\nLuis\nOxy",
          "hint": "3"
        }
      ]
    },
    {
      "id": "ts-40",
      "module": "Módulo 8 · Arrays",
      "title": "Sumar array",
      "sub": "Acumula.",
      "xp": 25,
      "content": "<h3>Suma</h3>",
      "task": "Suma [1,2,3,4] = 10.",
      "starter": "let nums: number[] = [1,2,3,4];\nlet suma: number = 0;\n// suma\n",
      "hints": [
        "suma = suma + nums[i]"
      ],
      "solution": "let nums: number[] = [1,2,3,4];\nlet suma: number = 0;\nfor (let i: number = 0; i < nums.length; i++) {\n  suma = suma + nums[i];\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    }
  ],
  "java": [
    {
      "id": "java-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer programa Java.",
      "xp": 10,
      "content": "<h3>Java</h3><pre>System.out.println(\"Hola\");</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // código\n  }\n}",
      "hints": [
        "System.out.println(\"Hola mundo\");"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hola mundo\");\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // imprime\n  }\n}",
      "hints": [
        "println"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Mi nombre es Oxylab\");\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable String",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>String</h3><pre>String nombre = \"Ana\";</pre>",
      "task": "String nombre = \"Luis\" y muéstralo.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // variable\n  }\n}",
      "hints": [
        "String nombre = \"Luis\";"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    String nombre = \"Luis\";\n    System.out.println(nombre);\n  }\n}",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>String</h3>",
      "task": "ciudad = \"México\" y muéstrala.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // variable\n  }\n}",
      "hints": [
        "String ciudad"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    String ciudad = \"México\";\n    System.out.println(ciudad);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3>",
      "task": "color=\"rojo\", cámbialo a \"verde\".",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    String color = \"rojo\";\n    // cambia\n  }\n}",
      "hints": [
        "color = \"verde\";"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    String color = \"rojo\";\n    color = \"verde\";\n    System.out.println(color);\n  }\n}",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Texto y número.",
      "xp": 15,
      "content": "<h3>Dos variables</h3>",
      "task": "nombre=\"Ana\", edad=20 (int), muestra ambos.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // dos variables\n  }\n}",
      "hints": [
        "int edad = 20;"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    String nombre = \"Ana\";\n    int edad = 20;\n    System.out.println(nombre);\n    System.out.println(edad);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatenar.",
      "xp": 15,
      "content": "<h3>Concatenar</h3>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    String nombre = \"Oxy\";\n    // saludo\n  }\n}",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    String nombre = \"Oxy\";\n    System.out.println(\"Hola \" + nombre);\n  }\n}",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "int.",
      "xp": 15,
      "content": "<h3>int</h3>",
      "task": "puntos = 50, muéstralo.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // numero\n  }\n}",
      "hints": [
        "int puntos = 50;"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    int puntos = 50;\n    System.out.println(puntos);\n  }\n}",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "total = 7 + 3.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // suma\n  }\n}",
      "hints": [
        "7 + 3"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    int total = 7 + 3;\n    System.out.println(total);\n  }\n}",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "resultado = 6 * 8.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // mult\n  }\n}",
      "hints": [
        "6 * 8"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    int resultado = 6 * 8;\n    System.out.println(resultado);\n  }\n}",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "a=10,b=5,suma.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    int a = 10;\n    int b = 5;\n    // suma\n  }\n}",
      "hints": [
        "a + b"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    int a = 10;\n    int b = 5;\n    int suma = a + b;\n    System.out.println(suma);\n  }\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "final en Java.",
      "xp": 20,
      "content": "<h3>final</h3><pre>final String PAIS = \"México\";</pre>",
      "task": "final String PAIS = \"México\", muéstrala.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // constante\n  }\n}",
      "hints": [
        "final String PAIS"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final String PAIS = \"México\";\n    System.out.println(PAIS);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "final int.",
      "xp": 20,
      "content": "<h3>final int</h3>",
      "task": "final int DIAS_SEMANA = 7.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // constante\n  }\n}",
      "hints": [
        "final int DIAS_SEMANA"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final int DIAS_SEMANA = 7;\n    System.out.println(DIAS_SEMANA);\n  }\n}",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa final.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    final int HORA = 60;\n    // calcula\n  }\n}",
      "hints": [
        "3 * HORA"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final int HORA = 60;\n    int minutos = 3 * HORA;\n    System.out.println(minutos);\n  }\n}",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP=\"Oxylab\", muestra \"Bienvenido a Oxylab\".",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // combina\n  }\n}",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final String APP = \"Oxylab\";\n    System.out.println(\"Bienvenido a \" + APP);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\", muestra PAIS.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // constantes\n  }\n}",
      "hints": [
        "final String PAIS"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final String MONEDA = \"MXN\";\n    final String PAIS = \"México\";\n    System.out.println(PAIS);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\", \"Hola Luis\".",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // combina\n  }\n}",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final String SALUDO = \"Hola\";\n    String nombre = \"Luis\";\n    System.out.println(SALUDO + \" \" + nombre);\n  }\n}",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos=10, +5, muestra.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    int puntos = 10;\n    // suma\n  }\n}",
      "hints": [
        "puntos + 5"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    int puntos = 10;\n    puntos = puntos + 5;\n    System.out.println(puntos);\n  }\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, total.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // total\n  }\n}",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final int PRECIO = 20;\n    int cantidad = 3;\n    int total = PRECIO * cantidad;\n    System.out.println(total);\n  }\n}",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ],
      "mode": "sim-java"
    },
    {
      "id": "java-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, mensaje completo.",
      "starter": "public class Main {\n  public static void main(String[] args) {\n    // reto final\n  }\n}",
      "hints": [
        "mensaje"
      ],
      "solution": "public class Main {\n  public static void main(String[] args) {\n    final String APP = \"Oxylab\";\n    int lecciones = 20;\n    String mensaje = APP + \" tiene \" + lecciones + \" lecciones\";\n    System.out.println(mensaje);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ],
      "mode": "sim-java"
    }
  ],
  "csharp": [
    {
      "id": "cs-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer programa C#.",
      "xp": 10,
      "content": "<h3>C#</h3><pre>Console.WriteLine(\"Hola\");</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // código\n  }\n}",
      "hints": [
        "Console.WriteLine(\"Hola mundo\");"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"Hola mundo\");\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // imprime\n  }\n}",
      "hints": [
        "WriteLine"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"Mi nombre es Oxylab\");\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable string",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>string</h3><pre>string nombre = \"Ana\";</pre>",
      "task": "string nombre = \"Luis\" y muéstralo.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // variable\n  }\n}",
      "hints": [
        "string nombre"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    string nombre = \"Luis\";\n    Console.WriteLine(nombre);\n  }\n}",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>string</h3>",
      "task": "ciudad = \"México\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // variable\n  }\n}",
      "hints": [
        "string ciudad"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    string ciudad = \"México\";\n    Console.WriteLine(ciudad);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3>",
      "task": "color=\"rojo\", cambia a \"verde\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    string color = \"rojo\";\n    // cambia\n  }\n}",
      "hints": [
        "color = \"verde\";"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    string color = \"rojo\";\n    color = \"verde\";\n    Console.WriteLine(color);\n  }\n}",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Texto y número.",
      "xp": 15,
      "content": "<h3>Dos variables</h3>",
      "task": "nombre=\"Ana\", edad=20, muestra ambos.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // dos variables\n  }\n}",
      "hints": [
        "int edad = 20;"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    string nombre = \"Ana\";\n    int edad = 20;\n    Console.WriteLine(nombre);\n    Console.WriteLine(edad);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatena.",
      "xp": 15,
      "content": "<h3>Concatenar</h3>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    string nombre = \"Oxy\";\n    // saludo\n  }\n}",
      "hints": [
        "+ nombre"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    string nombre = \"Oxy\";\n    Console.WriteLine(\"Hola \" + nombre);\n  }\n}",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "int.",
      "xp": 15,
      "content": "<h3>int</h3>",
      "task": "puntos = 50.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // numero\n  }\n}",
      "hints": [
        "int puntos = 50;"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    int puntos = 50;\n    Console.WriteLine(puntos);\n  }\n}",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "total = 7 + 3.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // suma\n  }\n}",
      "hints": [
        "7 + 3"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    int total = 7 + 3;\n    Console.WriteLine(total);\n  }\n}",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "resultado = 6 * 8.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // mult\n  }\n}",
      "hints": [
        "6 * 8"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    int resultado = 6 * 8;\n    Console.WriteLine(resultado);\n  }\n}",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "a=10,b=5,suma.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    int a = 10;\n    int b = 5;\n    // suma\n  }\n}",
      "hints": [
        "a + b"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    int a = 10;\n    int b = 5;\n    int suma = a + b;\n    Console.WriteLine(suma);\n  }\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "const en C#.",
      "xp": 20,
      "content": "<h3>const</h3><pre>const string PAIS = \"México\";</pre>",
      "task": "const string PAIS = \"México\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // constante\n  }\n}",
      "hints": [
        "const string PAIS"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const string PAIS = \"México\";\n    Console.WriteLine(PAIS);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "const int.",
      "xp": 20,
      "content": "<h3>const int</h3>",
      "task": "const int DIAS_SEMANA = 7.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // constante\n  }\n}",
      "hints": [
        "const int DIAS_SEMANA"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const int DIAS_SEMANA = 7;\n    Console.WriteLine(DIAS_SEMANA);\n  }\n}",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    const int HORA = 60;\n    // calcula\n  }\n}",
      "hints": [
        "3 * HORA"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const int HORA = 60;\n    int minutos = 3 * HORA;\n    Console.WriteLine(minutos);\n  }\n}",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP=\"Oxylab\", \"Bienvenido a Oxylab\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // combina\n  }\n}",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const string APP = \"Oxylab\";\n    Console.WriteLine(\"Bienvenido a \" + APP);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\", muestra PAIS.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // constantes\n  }\n}",
      "hints": [
        "const string PAIS"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const string MONEDA = \"MXN\";\n    const string PAIS = \"México\";\n    Console.WriteLine(PAIS);\n  }\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\".",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // combina\n  }\n}",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const string SALUDO = \"Hola\";\n    string nombre = \"Luis\";\n    Console.WriteLine(SALUDO + \" \" + nombre);\n  }\n}",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos=10, +5.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    int puntos = 10;\n    // suma\n  }\n}",
      "hints": [
        "puntos + 5"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    int puntos = 10;\n    puntos = puntos + 5;\n    Console.WriteLine(puntos);\n  }\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, total.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // total\n  }\n}",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const int PRECIO = 20;\n    int cantidad = 3;\n    int total = PRECIO * cantidad;\n    Console.WriteLine(total);\n  }\n}",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ],
      "mode": "sim-csharp"
    },
    {
      "id": "cs-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, mensaje.",
      "starter": "using System;\nclass Program {\n  static void Main() {\n    // reto final\n  }\n}",
      "hints": [
        "mensaje"
      ],
      "solution": "using System;\nclass Program {\n  static void Main() {\n    const string APP = \"Oxylab\";\n    int lecciones = 20;\n    string mensaje = APP + \" tiene \" + lecciones + \" lecciones\";\n    Console.WriteLine(mensaje);\n  }\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ],
      "mode": "sim-csharp"
    }
  ],
  "go": [
    {
      "id": "go-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer programa Go.",
      "xp": 10,
      "content": "<h3>Go</h3><pre>fmt.Println(\"Hola\")</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // código\n}",
      "hints": [
        "fmt.Println(\"Hola mundo\")"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  fmt.Println(\"Hola mundo\")\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // imprime\n}",
      "hints": [
        "Println"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  fmt.Println(\"Mi nombre es Oxylab\")\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>nombre := \"Ana\"</pre>",
      "task": "nombre := \"Luis\" y muéstralo.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // variable\n}",
      "hints": [
        "nombre := \"Luis\""
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  nombre := \"Luis\"\n  fmt.Println(nombre)\n}",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>Variable</h3>",
      "task": "ciudad := \"México\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // variable\n}",
      "hints": [
        "ciudad := \"México\""
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  ciudad := \"México\"\n  fmt.Println(ciudad)\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3><pre>color := \"rojo\"\ncolor = \"azul\"</pre>",
      "task": "color:=\"rojo\", cambia a \"verde\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  color := \"rojo\"\n  // cambia\n}",
      "hints": [
        "color = \"verde\""
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  color := \"rojo\"\n  color = \"verde\"\n  fmt.Println(color)\n}",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Dos valores.",
      "xp": 15,
      "content": "<h3>Dos variables</h3>",
      "task": "nombre=\"Ana\", edad=20.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // dos variables\n}",
      "hints": [
        "edad := 20"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  nombre := \"Ana\"\n  edad := 20\n  fmt.Println(nombre)\n  fmt.Println(edad)\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatenar.",
      "xp": 15,
      "content": "<h3>Concatenar</h3>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  nombre := \"Oxy\"\n  // saludo\n}",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  nombre := \"Oxy\"\n  fmt.Println(\"Hola \" + nombre)\n}",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "Números.",
      "xp": 15,
      "content": "<h3>Número</h3>",
      "task": "puntos := 50.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // numero\n}",
      "hints": [
        "puntos := 50"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  puntos := 50\n  fmt.Println(puntos)\n}",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "total := 7 + 3.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // suma\n}",
      "hints": [
        "7 + 3"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  total := 7 + 3\n  fmt.Println(total)\n}",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "resultado := 6 * 8.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // mult\n}",
      "hints": [
        "6 * 8"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  resultado := 6 * 8\n  fmt.Println(resultado)\n}",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "a:=10,b:=5,suma.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  a := 10\n  b := 5\n  // suma\n}",
      "hints": [
        "a + b"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  a := 10\n  b := 5\n  suma := a + b\n  fmt.Println(suma)\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "const en Go.",
      "xp": 20,
      "content": "<h3>const</h3><pre>const PAIS = \"México\"</pre>",
      "task": "const PAIS = \"México\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // constante\n}",
      "hints": [
        "const PAIS = \"México\""
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const PAIS = \"México\"\n  fmt.Println(PAIS)\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "const número.",
      "xp": 20,
      "content": "<h3>const</h3>",
      "task": "const DIAS_SEMANA = 7.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // constante\n}",
      "hints": [
        "const DIAS_SEMANA = 7"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const DIAS_SEMANA = 7\n  fmt.Println(DIAS_SEMANA)\n}",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  const HORA = 60\n  // calcula\n}",
      "hints": [
        "3 * HORA"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const HORA = 60\n  minutos := 3 * HORA\n  fmt.Println(minutos)\n}",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP=\"Oxylab\", \"Bienvenido a Oxylab\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // combina\n}",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const APP = \"Oxylab\"\n  fmt.Println(\"Bienvenido a \" + APP)\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // constantes\n}",
      "hints": [
        "const PAIS"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const MONEDA = \"MXN\"\n  const PAIS = \"México\"\n  fmt.Println(PAIS)\n}",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\".",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // combina\n}",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const SALUDO = \"Hola\"\n  nombre := \"Luis\"\n  fmt.Println(SALUDO + \" \" + nombre)\n}",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos:=10, +5.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  puntos := 10\n  // suma\n}",
      "hints": [
        "puntos + 5"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  puntos := 10\n  puntos = puntos + 5\n  fmt.Println(puntos)\n}",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, total.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // total\n}",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const PRECIO = 20\n  cantidad := 3\n  total := PRECIO * cantidad\n  fmt.Println(total)\n}",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ],
      "mode": "sim-go"
    },
    {
      "id": "go-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, mensaje.",
      "starter": "package main\nimport \"fmt\"\nfunc main() {\n  // reto final\n}",
      "hints": [
        "mensaje"
      ],
      "solution": "package main\nimport \"fmt\"\nfunc main() {\n  const APP = \"Oxylab\"\n  lecciones := 20\n  mensaje := APP + \" tiene \" + lecciones + \" lecciones\"\n  fmt.Println(mensaje)\n}",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ],
      "mode": "sim-go"
    }
  ],
  "php": [
    {
      "id": "php-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer PHP.",
      "xp": 10,
      "content": "<h3>PHP</h3><pre>&lt;?php\necho \"Hola\";</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "<?php\n// código\n",
      "hints": [
        "echo \"Hola mundo\";"
      ],
      "solution": "<?php\necho \"Hola mundo\";",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "<?php\n",
      "hints": [
        "echo"
      ],
      "solution": "<?php\necho \"Mi nombre es Oxylab\";",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>$nombre = \"Ana\";</pre>",
      "task": "$nombre = \"Luis\" y muéstralo.",
      "starter": "<?php\n// variable\n",
      "hints": [
        "$nombre = \"Luis\";"
      ],
      "solution": "<?php\n$nombre = \"Luis\";\necho $nombre;",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>Variable</h3>",
      "task": "$ciudad = \"México\".",
      "starter": "<?php\n// variable\n",
      "hints": [
        "$ciudad = \"México\";"
      ],
      "solution": "<?php\n$ciudad = \"México\";\necho $ciudad;",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3>",
      "task": "$color=\"rojo\", cambia a \"verde\".",
      "starter": "<?php\n$color = \"rojo\";\n// cambia\n",
      "hints": [
        "$color = \"verde\";"
      ],
      "solution": "<?php\n$color = \"rojo\";\n$color = \"verde\";\necho $color;",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Dos valores.",
      "xp": 15,
      "content": "<h3>Dos variables</h3>",
      "task": "nombre=\"Ana\", edad=20.",
      "starter": "<?php\n// dos variables\n",
      "hints": [
        "$edad = 20;"
      ],
      "solution": "<?php\n$nombre = \"Ana\";\n$edad = 20;\necho $nombre . \"\\n\" . $edad;",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatenar con punto.",
      "xp": 15,
      "content": "<h3>Concatenar</h3><pre>echo \"Hola \" . $nombre;</pre>",
      "task": "nombre=\"Oxy\", muestra \"Hola Oxy\".",
      "starter": "<?php\n$nombre = \"Oxy\";\n// saludo\n",
      "hints": [
        "\"Hola \" . $nombre"
      ],
      "solution": "<?php\n$nombre = \"Oxy\";\necho \"Hola \" . $nombre;",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "Números.",
      "xp": 15,
      "content": "<h3>Número</h3>",
      "task": "$puntos = 50.",
      "starter": "<?php\n// numero\n",
      "hints": [
        "$puntos = 50;"
      ],
      "solution": "<?php\n$puntos = 50;\necho $puntos;",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "$total = 7 + 3.",
      "starter": "<?php\n// suma\n",
      "hints": [
        "7 + 3"
      ],
      "solution": "<?php\n$total = 7 + 3;\necho $total;",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "$resultado = 6 * 8.",
      "starter": "<?php\n// mult\n",
      "hints": [
        "6 * 8"
      ],
      "solution": "<?php\n$resultado = 6 * 8;\necho $resultado;",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "$a=10,$b=5,$suma.",
      "starter": "<?php\n$a = 10;\n$b = 5;\n// suma\n",
      "hints": [
        "$a + $b"
      ],
      "solution": "<?php\n$a = 10;\n$b = 5;\n$suma = $a + $b;\necho $suma;",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-12",
      "module": "Módulo 3 · Constantes",
      "title": "Tu primera constante",
      "sub": "const en PHP.",
      "xp": 20,
      "content": "<h3>const</h3><pre>const PAIS = \"México\";</pre>",
      "task": "const PAIS = \"México\".",
      "starter": "<?php\n// constante\n",
      "hints": [
        "const PAIS = \"México\";"
      ],
      "solution": "<?php\nconst PAIS = \"México\";\necho PAIS;",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "const número.",
      "xp": 20,
      "content": "<h3>const</h3>",
      "task": "const DIAS_SEMANA = 7.",
      "starter": "<?php\n// constante\n",
      "hints": [
        "const DIAS_SEMANA = 7;"
      ],
      "solution": "<?php\nconst DIAS_SEMANA = 7;\necho DIAS_SEMANA;",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa const.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "<?php\nconst HORA = 60;\n// calcula\n",
      "hints": [
        "3 * HORA"
      ],
      "solution": "<?php\nconst HORA = 60;\n$minutos = 3 * HORA;\necho $minutos;",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP=\"Oxylab\", muestra \"Bienvenido a Oxylab\".",
      "starter": "<?php\n// combina\n",
      "hints": [
        "\"Bienvenido a \" . APP"
      ],
      "solution": "<?php\nconst APP = \"Oxylab\";\necho \"Bienvenido a \" . APP;",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\".",
      "starter": "<?php\n// constantes\n",
      "hints": [
        "const PAIS"
      ],
      "solution": "<?php\nconst MONEDA = \"MXN\";\nconst PAIS = \"México\";\necho PAIS;",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", $nombre=\"Luis\".",
      "starter": "<?php\n// combina\n",
      "hints": [
        "SALUDO . \" \" . $nombre"
      ],
      "solution": "<?php\nconst SALUDO = \"Hola\";\n$nombre = \"Luis\";\necho SALUDO . \" \" . $nombre;",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "$puntos=10, +5.",
      "starter": "<?php\n$puntos = 10;\n// suma\n",
      "hints": [
        "$puntos + 5"
      ],
      "solution": "<?php\n$puntos = 10;\n$puntos = $puntos + 5;\necho $puntos;",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, $cantidad=3, total.",
      "starter": "<?php\n// total\n",
      "hints": [
        "PRECIO * $cantidad"
      ],
      "solution": "<?php\nconst PRECIO = 20;\n$cantidad = 3;\n$total = PRECIO * $cantidad;\necho $total;",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ],
      "mode": "sim-php"
    },
    {
      "id": "php-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", $lecciones=20, mensaje.",
      "starter": "<?php\n// reto final\n",
      "hints": [
        "$mensaje"
      ],
      "solution": "<?php\nconst APP = \"Oxylab\";\n$lecciones = 20;\n$mensaje = APP . \" tiene \" . $lecciones . \" lecciones\";\necho $mensaje;",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ],
      "mode": "sim-php"
    }
  ],
  "ruby": [
    {
      "id": "ruby-1",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime un mensaje",
      "sub": "Primer Ruby.",
      "xp": 10,
      "content": "<h3>Ruby</h3><pre>puts \"Hola\"</pre>",
      "task": "Muestra <code>Hola mundo</code>",
      "starter": "# código\n",
      "hints": [
        "puts \"Hola mundo\""
      ],
      "solution": "puts \"Hola mundo\"",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Hola mundo"
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-2",
      "module": "Módulo 1 · Primeros pasos",
      "title": "Imprime tu nombre",
      "sub": "Texto.",
      "xp": 10,
      "content": "<h3>Texto</h3>",
      "task": "Muestra <code>Mi nombre es Oxylab</code>",
      "starter": "# imprime\n",
      "hints": [
        "puts"
      ],
      "solution": "puts \"Mi nombre es Oxylab\"",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Mi nombre es Oxylab",
          "hint": "Texto exacto."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-3",
      "module": "Módulo 2 · Variables",
      "title": "Variable",
      "sub": "Guarda texto.",
      "xp": 10,
      "content": "<h3>Variable</h3><pre>nombre = \"Ana\"\nputs nombre</pre>",
      "task": "nombre = \"Luis\".",
      "starter": "# variable\n",
      "hints": [
        "nombre = \"Luis\""
      ],
      "solution": "nombre = \"Luis\"\nputs nombre",
      "tests": [
        {
          "name": "Luis",
          "type": "output",
          "expected": "Luis",
          "hint": "Luis."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-4",
      "module": "Módulo 2 · Variables",
      "title": "Variable ciudad",
      "sub": "Otra variable.",
      "xp": 10,
      "content": "<h3>Variable</h3>",
      "task": "ciudad = \"México\".",
      "starter": "# variable\n",
      "hints": [
        "ciudad = \"México\""
      ],
      "solution": "ciudad = \"México\"\nputs ciudad",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-5",
      "module": "Módulo 2 · Variables",
      "title": "Cambia un valor",
      "sub": "Reasigna.",
      "xp": 15,
      "content": "<h3>Reasignar</h3>",
      "task": "color=\"rojo\", cambia a \"verde\".",
      "starter": "color = \"rojo\"\n# cambia\n",
      "hints": [
        "color = \"verde\""
      ],
      "solution": "color = \"rojo\"\ncolor = \"verde\"\nputs color",
      "tests": [
        {
          "name": "verde",
          "type": "output",
          "expected": "verde",
          "hint": "verde."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-6",
      "module": "Módulo 2 · Variables",
      "title": "Dos variables",
      "sub": "Dos valores.",
      "xp": 15,
      "content": "<h3>Dos variables</h3>",
      "task": "nombre=\"Ana\", edad=20.",
      "starter": "# dos variables\n",
      "hints": [
        "edad = 20"
      ],
      "solution": "nombre = \"Ana\"\nedad = 20\nputs nombre\nputs edad",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Ana\n20",
          "hint": "Ana y 20."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-7",
      "module": "Módulo 2 · Variables",
      "title": "Unir texto",
      "sub": "Concatenar.",
      "xp": 15,
      "content": "<h3>Concatenar</h3>",
      "task": "nombre=\"Oxy\", \"Hola Oxy\".",
      "starter": "nombre = \"Oxy\"\n# saludo\n",
      "hints": [
        "\"Hola \" + nombre"
      ],
      "solution": "nombre = \"Oxy\"\nputs \"Hola \" + nombre",
      "tests": [
        {
          "name": "Hola Oxy",
          "type": "output",
          "expected": "Hola Oxy",
          "hint": "Hola Oxy."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-8",
      "module": "Módulo 2 · Variables",
      "title": "Variable numérica",
      "sub": "Números.",
      "xp": 15,
      "content": "<h3>Número</h3>",
      "task": "puntos = 50.",
      "starter": "# numero\n",
      "hints": [
        "puntos = 50"
      ],
      "solution": "puntos = 50\nputs puntos",
      "tests": [
        {
          "name": "50",
          "type": "output",
          "expected": "50",
          "hint": "50."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-9",
      "module": "Módulo 2 · Variables",
      "title": "Suma",
      "sub": "Suma.",
      "xp": 15,
      "content": "<h3>Suma</h3>",
      "task": "total = 7 + 3.",
      "starter": "# suma\n",
      "hints": [
        "7 + 3"
      ],
      "solution": "total = 7 + 3\nputs total",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-10",
      "module": "Módulo 2 · Variables",
      "title": "Multiplicación",
      "sub": "Multiplica.",
      "xp": 15,
      "content": "<h3>Multiplicar</h3>",
      "task": "resultado = 6 * 8.",
      "starter": "# mult\n",
      "hints": [
        "6 * 8"
      ],
      "solution": "resultado = 6 * 8\nputs resultado",
      "tests": [
        {
          "name": "48",
          "type": "output",
          "expected": "48",
          "hint": "48."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-11",
      "module": "Módulo 2 · Variables",
      "title": "Calcular con variables",
      "sub": "Opera.",
      "xp": 20,
      "content": "<h3>Operar</h3>",
      "task": "a=10,b=5,suma.",
      "starter": "a = 10\nb = 5\n# suma\n",
      "hints": [
        "a + b"
      ],
      "solution": "a = 10\nb = 5\nsuma = a + b\nputs suma",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-12",
      "module": "Módulo 3 · Constantes",
      "title": "Constante",
      "sub": "Constante en Ruby (MAYÚSCULA).",
      "xp": 20,
      "content": "<h3>Constante</h3><p>En Ruby las constantes empiezan con mayúscula.</p><pre>PAIS = \"México\"</pre>",
      "task": "PAIS = \"México\".",
      "starter": "# constante\n",
      "hints": [
        "PAIS = \"México\""
      ],
      "solution": "PAIS = \"México\"\nputs PAIS",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "México."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-13",
      "module": "Módulo 3 · Constantes",
      "title": "Constante numérica",
      "sub": "Constante.",
      "xp": 20,
      "content": "<h3>Constante</h3>",
      "task": "DIAS_SEMANA = 7.",
      "starter": "# constante\n",
      "hints": [
        "DIAS_SEMANA = 7"
      ],
      "solution": "DIAS_SEMANA = 7\nputs DIAS_SEMANA",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-14",
      "module": "Módulo 3 · Constantes",
      "title": "Constante en cálculo",
      "sub": "Usa constante.",
      "xp": 20,
      "content": "<h3>Calcular</h3>",
      "task": "HORA=60, minutos en 3 horas.",
      "starter": "HORA = 60\n# calcula\n",
      "hints": [
        "3 * HORA"
      ],
      "solution": "HORA = 60\nminutos = 3 * HORA\nputs minutos",
      "tests": [
        {
          "name": "180",
          "type": "output",
          "expected": "180",
          "hint": "180."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-15",
      "module": "Módulo 3 · Constantes",
      "title": "Constante + texto",
      "sub": "Combina.",
      "xp": 20,
      "content": "<h3>Mensaje</h3>",
      "task": "APP=\"Oxylab\", \"Bienvenido a Oxylab\".",
      "starter": "# combina\n",
      "hints": [
        "\"Bienvenido a \" + APP"
      ],
      "solution": "APP = \"Oxylab\"\nputs \"Bienvenido a \" + APP",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Bienvenido a Oxylab",
          "hint": "Une texto."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-16",
      "module": "Módulo 3 · Constantes",
      "title": "Dos constantes",
      "sub": "Varias.",
      "xp": 20,
      "content": "<h3>Dos const</h3>",
      "task": "MONEDA=\"MXN\", PAIS=\"México\".",
      "starter": "# constantes\n",
      "hints": [
        "PAIS"
      ],
      "solution": "MONEDA = \"MXN\"\nPAIS = \"México\"\nputs PAIS",
      "tests": [
        {
          "name": "México",
          "type": "output",
          "expected": "México",
          "hint": "PAIS."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-17",
      "module": "Módulo 4 · Combinando",
      "title": "Constante y variable",
      "sub": "Combina.",
      "xp": 25,
      "content": "<h3>Mezcla</h3>",
      "task": "SALUDO=\"Hola\", nombre=\"Luis\".",
      "starter": "# combina\n",
      "hints": [
        "SALUDO + \" \" + nombre"
      ],
      "solution": "SALUDO = \"Hola\"\nnombre = \"Luis\"\nputs SALUDO + \" \" + nombre",
      "tests": [
        {
          "name": "Hola Luis",
          "type": "output",
          "expected": "Hola Luis",
          "hint": "Hola Luis."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-18",
      "module": "Módulo 4 · Combinando",
      "title": "Actualizar variable",
      "sub": "Recalcula.",
      "xp": 25,
      "content": "<h3>Actualizar</h3>",
      "task": "puntos=10, +5.",
      "starter": "puntos = 10\n# suma\n",
      "hints": [
        "puntos + 5"
      ],
      "solution": "puntos = 10\npuntos = puntos + 5\nputs puntos",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-19",
      "module": "Módulo 4 · Combinando",
      "title": "Precio total",
      "sub": "Reto.",
      "xp": 25,
      "content": "<h3>Reto</h3>",
      "task": "PRECIO=20, cantidad=3, total.",
      "starter": "# total\n",
      "hints": [
        "PRECIO * cantidad"
      ],
      "solution": "PRECIO = 20\ncantidad = 3\ntotal = PRECIO * cantidad\nputs total",
      "tests": [
        {
          "name": "60",
          "type": "output",
          "expected": "60",
          "hint": "60."
        }
      ],
      "mode": "sim-ruby"
    },
    {
      "id": "ruby-20",
      "module": "Módulo 4 · Combinando",
      "title": "Reto final",
      "sub": "Combina todo.",
      "xp": 30,
      "content": "<h3>Reto final</h3>",
      "task": "APP=\"Oxylab\", lecciones=20, mensaje.",
      "starter": "# reto final\n",
      "hints": [
        "mensaje"
      ],
      "solution": "APP = \"Oxylab\"\nlecciones = 20\nmensaje = APP + \" tiene \" + lecciones.to_s + \" lecciones\"\nputs mensaje",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Oxylab tiene 20 lecciones",
          "hint": "Mensaje completo."
        }
      ],
      "mode": "sim-ruby"
    }
  ],
  "git": [
    {
      "id": "git-1",
      "module": "Módulo 1 · Básicos",
      "title": "Iniciar repositorio",
      "sub": "Crea un repo.",
      "xp": 10,
      "content": "<h3>git init</h3><p>Crea un repositorio.</p>",
      "task": "Escribe el comando para iniciar un repo.",
      "starter": "# comando\n",
      "hints": [
        "git init"
      ],
      "solution": "git init",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git init",
          "hint": "git init"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-2",
      "module": "Módulo 1 · Básicos",
      "title": "Ver estado",
      "sub": "Revisa cambios.",
      "xp": 10,
      "content": "<h3>git status</h3><p>Muestra el estado.</p>",
      "task": "Ver estado del repo.",
      "starter": "# comando\n",
      "hints": [
        "git status"
      ],
      "solution": "git status",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git status",
          "hint": "git status"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-3",
      "module": "Módulo 1 · Básicos",
      "title": "Configurar nombre",
      "sub": "Identidad.",
      "xp": 10,
      "content": "<h3>git config</h3><pre>git config user.name \"Tu Nombre\"</pre>",
      "task": "Configura nombre \"Oxy\".",
      "starter": "# comando\n",
      "hints": [
        "git config user.name \"Oxy\""
      ],
      "solution": "git config user.name \"Oxy\"",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git config user.name \"Oxy\"",
          "hint": "Usa comillas."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-4",
      "module": "Módulo 1 · Básicos",
      "title": "Configurar email",
      "sub": "Identidad.",
      "xp": 10,
      "content": "<h3>git config</h3>",
      "task": "Configura email \"oxy@oxylab.dev\".",
      "starter": "# comando\n",
      "hints": [
        "git config user.email \"oxy@oxylab.dev\""
      ],
      "solution": "git config user.email \"oxy@oxylab.dev\"",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git config user.email \"oxy@oxylab.dev\"",
          "hint": "Email exacto."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-5",
      "module": "Módulo 2 · Cambios",
      "title": "Agregar un archivo",
      "sub": "Staging.",
      "xp": 15,
      "content": "<h3>git add</h3><pre>git add archivo.txt</pre>",
      "task": "Agrega index.html.",
      "starter": "# comando\n",
      "hints": [
        "git add index.html"
      ],
      "solution": "git add index.html",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git add index.html",
          "hint": "git add index.html"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-6",
      "module": "Módulo 2 · Cambios",
      "title": "Agregar todo",
      "sub": "Staging total.",
      "xp": 15,
      "content": "<h3>git add .</h3><p>Agrega todos los cambios.</p>",
      "task": "Agrega todos los cambios.",
      "starter": "# comando\n",
      "hints": [
        "git add ."
      ],
      "solution": "git add .",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git add .",
          "hint": "git add ."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-7",
      "module": "Módulo 2 · Cambios",
      "title": "Primer commit",
      "sub": "Guarda versión.",
      "xp": 15,
      "content": "<h3>git commit</h3><pre>git commit -m \"mensaje\"</pre>",
      "task": "Commit con mensaje \"Inicio\".",
      "starter": "# comando\n",
      "hints": [
        "git commit -m \"Inicio\""
      ],
      "solution": "git commit -m \"Inicio\"",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git commit -m \"Inicio\"",
          "hint": "Mensaje Inicio."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-8",
      "module": "Módulo 2 · Cambios",
      "title": "Ver historial",
      "sub": "Log.",
      "xp": 15,
      "content": "<h3>git log</h3>",
      "task": "Muestra el historial.",
      "starter": "# comando\n",
      "hints": [
        "git log"
      ],
      "solution": "git log",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git log",
          "hint": "git log"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-9",
      "module": "Módulo 2 · Cambios",
      "title": "Ver diferencias",
      "sub": "Diff.",
      "xp": 15,
      "content": "<h3>git diff</h3>",
      "task": "Muestra diferencias.",
      "starter": "# comando\n",
      "hints": [
        "git diff"
      ],
      "solution": "git diff",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git diff",
          "hint": "git diff"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-10",
      "module": "Módulo 2 · Cambios",
      "title": "Crear .gitignore",
      "sub": "Ignorar archivos.",
      "xp": 15,
      "content": "<h3>.gitignore</h3><p>Lista archivos a ignorar.</p>",
      "task": "Escribe el comando para crear archivo .gitignore (usa echo):",
      "starter": " # pista: echo node_modules > .gitignore\n",
      "hints": [
        "echo node_modules > .gitignore"
      ],
      "solution": "echo node_modules > .gitignore",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "echo node_modules > .gitignore",
          "hint": "Comando exacto."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-11",
      "module": "Módulo 3 · Ramas",
      "title": "Crear rama",
      "sub": "Nueva rama.",
      "xp": 20,
      "content": "<h3>git branch</h3><pre>git branch nueva-rama</pre>",
      "task": "Crea rama \"feature\".",
      "starter": "# comando\n",
      "hints": [
        "git branch feature"
      ],
      "solution": "git branch feature",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git branch feature",
          "hint": "git branch feature"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-12",
      "module": "Módulo 3 · Ramas",
      "title": "Cambiar de rama",
      "sub": "Checkout.",
      "xp": 20,
      "content": "<h3>git checkout</h3>",
      "task": "Cambia a rama \"feature\".",
      "starter": "# comando\n",
      "hints": [
        "git checkout feature"
      ],
      "solution": "git checkout feature",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git checkout feature",
          "hint": "git checkout feature"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-13",
      "module": "Módulo 3 · Ramas",
      "title": "Crear y cambiar",
      "sub": "Atajo.",
      "xp": 20,
      "content": "<h3>git checkout -b</h3>",
      "task": "Crea y cambia a rama \"dev\".",
      "starter": "# comando\n",
      "hints": [
        "git checkout -b dev"
      ],
      "solution": "git checkout -b dev",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git checkout -b dev",
          "hint": "git checkout -b dev"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-14",
      "module": "Módulo 3 · Ramas",
      "title": "Ver ramas",
      "sub": "Listar.",
      "xp": 20,
      "content": "<h3>git branch</h3>",
      "task": "Lista las ramas.",
      "starter": "# comando\n",
      "hints": [
        "git branch"
      ],
      "solution": "git branch",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git branch",
          "hint": "git branch"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-15",
      "module": "Módulo 3 · Ramas",
      "title": "Fusionar rama",
      "sub": "Merge.",
      "xp": 20,
      "content": "<h3>git merge</h3>",
      "task": "Fusiona \"feature\" en la rama actual.",
      "starter": "# comando\n",
      "hints": [
        "git merge feature"
      ],
      "solution": "git merge feature",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git merge feature",
          "hint": "git merge feature"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-16",
      "module": "Módulo 4 · Remoto",
      "title": "Agregar remoto",
      "sub": "Conectar a GitHub.",
      "xp": 20,
      "content": "<h3>git remote add</h3>",
      "task": "Agrega remoto origin https://github.com/oxy/repo.git",
      "starter": "# comando\n",
      "hints": [
        "git remote add origin https://github.com/oxy/repo.git"
      ],
      "solution": "git remote add origin https://github.com/oxy/repo.git",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git remote add origin https://github.com/oxy/repo.git",
          "hint": "URL exacta."
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-17",
      "module": "Módulo 4 · Remoto",
      "title": "Ver remotos",
      "sub": "Listar remotos.",
      "xp": 20,
      "content": "<h3>git remote -v</h3>",
      "task": "Ver remotos.",
      "starter": "# comando\n",
      "hints": [
        "git remote -v"
      ],
      "solution": "git remote -v",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git remote -v",
          "hint": "git remote -v"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-18",
      "module": "Módulo 4 · Remoto",
      "title": "Subir cambios",
      "sub": "Push.",
      "xp": 25,
      "content": "<h3>git push</h3>",
      "task": "Sube a origin main.",
      "starter": "# comando\n",
      "hints": [
        "git push origin main"
      ],
      "solution": "git push origin main",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git push origin main",
          "hint": "git push origin main"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-19",
      "module": "Módulo 4 · Remoto",
      "title": "Traer cambios",
      "sub": "Pull.",
      "xp": 25,
      "content": "<h3>git pull</h3>",
      "task": "Trae cambios de origin main.",
      "starter": "# comando\n",
      "hints": [
        "git pull origin main"
      ],
      "solution": "git pull origin main",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git pull origin main",
          "hint": "git pull origin main"
        }
      ],
      "mode": "terminal"
    },
    {
      "id": "git-20",
      "module": "Módulo 4 · Remoto",
      "title": "Clonar repo",
      "sub": "Clonar.",
      "xp": 30,
      "content": "<h3>git clone</h3>",
      "task": "Clona https://github.com/oxy/repo.git",
      "starter": "# comando\n",
      "hints": [
        "git clone https://github.com/oxy/repo.git"
      ],
      "solution": "git clone https://github.com/oxy/repo.git",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "git clone https://github.com/oxy/repo.git",
          "hint": "git clone ..."
        }
      ],
      "mode": "terminal"
    }
  ],
  "alg": [
    {
      "id": "alg-1",
      "module": "Módulo 1 · ¿Qué es un algoritmo?",
      "title": "Qué es un algoritmo",
      "sub": "Pasos ordenados para resolver un problema.",
      "xp": 10,
      "content": "<h3>Algoritmo</h3><p>Un algoritmo es una serie de pasos claros y ordenados para lograr un resultado. Ejemplo: receta de cocina.</p><p>Reglas: orden, claridad, fin.</p>",
      "task": "Muestra el resultado de este algoritmo: imprimir <code>Hola mundo</code>.",
      "starter": "// escribe el paso final en código\n",
      "hints": [
        "Usa console.log(...)"
      ],
      "solution": "console.log(\"Hola mundo\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola mundo",
          "hint": "Imprime Hola mundo"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 320 260\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a1\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"35\" rx=\"70\" ry=\"25\"/><text class=\"fc-text\" x=\"160\" y=\"40\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"60\" x2=\"160\" y2=\"95\" marker-end=\"url(#a1)\"/>\n<rect class=\"fc-io\" x=\"85\" y=\"95\" width=\"150\" height=\"45\" rx=\"6\"/><text class=\"fc-text\" x=\"160\" y=\"123\" text-anchor=\"middle\">Mostrar \"Hola\"</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"140\" x2=\"160\" y2=\"175\" marker-end=\"url(#a1)\"/>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"200\" rx=\"70\" ry=\"25\"/><text class=\"fc-text\" x=\"160\" y=\"205\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-2",
      "module": "Módulo 1 · ¿Qué es un algoritmo?",
      "title": "Secuencia",
      "sub": "Un paso tras otro.",
      "xp": 10,
      "content": "<h3>Secuencia</h3><p>Los algoritmos se ejecutan en orden, de arriba hacia abajo.</p>",
      "task": "Muestra primero <code>Paso 1</code> y luego <code>Paso 2</code>.",
      "starter": "// dos pasos\n",
      "hints": [
        "Dos console.log en orden"
      ],
      "solution": "console.log(\"Paso 1\");\nconsole.log(\"Paso 2\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Paso 1\nPaso 2",
          "hint": "En orden."
        }
      ]
    },
    {
      "id": "alg-3",
      "module": "Módulo 1 · ¿Qué es un algoritmo?",
      "title": "Entrada, proceso, salida",
      "sub": "Estructura básica.",
      "xp": 10,
      "content": "<h3>Entrada ? Proceso ? Salida</h3><p>Entrada: datos. Proceso: cálculo. Salida: resultado.</p><pre>Entrada: 2 y 3\nProceso: 2 + 3\nSalida: 5</pre>",
      "task": "Calcula 2+3 y muestra el resultado.",
      "starter": "// calcula\n",
      "hints": [
        "console.log(2 + 3);"
      ],
      "solution": "console.log(2 + 3);",
      "tests": [
        {
          "name": "Salida 5",
          "type": "output",
          "expected": "5",
          "hint": "2+3=5"
        }
      ]
    },
    {
      "id": "alg-4",
      "module": "Módulo 1 · ¿Qué es un algoritmo?",
      "title": "Diagrama de flujo: s?mbolos",
      "sub": "Formas básicas.",
      "xp": 10,
      "content": "<h3>Símbolos</h3><p><b>?valo</b>: Inicio/Fin. <b>Rect?ngulo</b>: Proceso. <b>Paralelogramo</b>: Entrada/Salida. <b>Rombo</b>: Decisión.</p>",
      "task": "Representa la salida \"Hola\" imprimi?ndola.",
      "starter": "// salida\n",
      "hints": [
        "console.log(\"Hola\")"
      ],
      "solution": "console.log(\"Hola\");",
      "tests": [
        {
          "name": "Correcto",
          "type": "output",
          "expected": "Hola",
          "hint": "Hola"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 320 260\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a1\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"35\" rx=\"70\" ry=\"25\"/><text class=\"fc-text\" x=\"160\" y=\"40\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"60\" x2=\"160\" y2=\"95\" marker-end=\"url(#a1)\"/>\n<rect class=\"fc-io\" x=\"85\" y=\"95\" width=\"150\" height=\"45\" rx=\"6\"/><text class=\"fc-text\" x=\"160\" y=\"123\" text-anchor=\"middle\">Mostrar \"Hola\"</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"140\" x2=\"160\" y2=\"175\" marker-end=\"url(#a1)\"/>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"200\" rx=\"70\" ry=\"25\"/><text class=\"fc-text\" x=\"160\" y=\"205\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-5",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Variable en algoritmo",
      "sub": "Guardar un dato.",
      "xp": 15,
      "content": "<h3>Variable</h3><p>Una variable guarda un dato para usarlo despu?s.</p>",
      "task": "Crea nombre=\"Ana\" y mu?stralo.",
      "starter": "// variable\n",
      "hints": [
        "let nombre = \"Ana\";"
      ],
      "solution": "let nombre = \"Ana\";\nconsole.log(nombre);",
      "tests": [
        {
          "name": "Ana",
          "type": "output",
          "expected": "Ana",
          "hint": "Ana"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 320 320\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a2\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"30\" rx=\"60\" ry=\"22\"/><text class=\"fc-text\" x=\"160\" y=\"35\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"52\" x2=\"160\" y2=\"80\" marker-end=\"url(#a2)\"/>\n<rect class=\"fc-node\" x=\"80\" y=\"80\" width=\"160\" height=\"40\" rx=\"6\"/><text class=\"fc-text\" x=\"160\" y=\"105\" text-anchor=\"middle\">nombre = \"Ana\"</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"120\" x2=\"160\" y2=\"150\" marker-end=\"url(#a2)\"/>\n<rect class=\"fc-io\" x=\"80\" y=\"150\" width=\"160\" height=\"40\" rx=\"6\"/><text class=\"fc-text\" x=\"160\" y=\"175\" text-anchor=\"middle\">Mostrar nombre</text>\n<line class=\"fc-line\" x1=\"160\" y1=\"190\" x2=\"160\" y2=\"220\" marker-end=\"url(#a2)\"/>\n<ellipse class=\"fc-start\" cx=\"160\" cy=\"245\" rx=\"60\" ry=\"22\"/><text class=\"fc-text\" x=\"160\" y=\"250\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-6",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Constante en algoritmo",
      "sub": "Valor fijo.",
      "xp": 15,
      "content": "<h3>Constante</h3><p>Una constante no cambia durante el algoritmo.</p>",
      "task": "Crea const PI = 3.14 y mu?strala.",
      "starter": "// constante\n",
      "hints": [
        "const PI = 3.14;"
      ],
      "solution": "const PI = 3.14;\nconsole.log(PI);",
      "tests": [
        {
          "name": "3.14",
          "type": "output",
          "expected": "3.14",
          "hint": "3.14"
        }
      ]
    },
    {
      "id": "alg-7",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Proceso con variables",
      "sub": "Calcular.",
      "xp": 15,
      "content": "<h3>Proceso</h3><p>Usa variables para calcular.</p>",
      "task": "a=4, b=6, muestra la suma.",
      "starter": "let a = 4;\nlet b = 6;\n// suma\n",
      "hints": [
        "let suma = a + b;"
      ],
      "solution": "let a = 4;\nlet b = 6;\nlet suma = a + b;\nconsole.log(suma);",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    },
    {
      "id": "alg-8",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Algoritmo de área",
      "sub": "Fórmula.",
      "xp": 15,
      "content": "<h3>área de rect?ngulo</h3><p>área = base * altura</p>",
      "task": "base=5, altura=3, muestra área.",
      "starter": "let base = 5;\nlet altura = 3;\n// área\n",
      "hints": [
        "base * altura"
      ],
      "solution": "let base = 5;\nlet altura = 3;\nlet area = base * altura;\nconsole.log(area);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15"
        }
      ]
    },
    {
      "id": "alg-9",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Usar constante en fórmula",
      "sub": "Const + var.",
      "xp": 20,
      "content": "<h3>Constante en fórmula</h3><p>Ej: IVA fijo.</p>",
      "task": "const IVA=16, precio=100, muestra precio+IVA.",
      "starter": "const IVA = 16;\nlet precio = 100;\n// total\n",
      "hints": [
        "precio + IVA"
      ],
      "solution": "const IVA = 16;\nlet precio = 100;\nlet total = precio + IVA;\nconsole.log(total);",
      "tests": [
        {
          "name": "116",
          "type": "output",
          "expected": "116",
          "hint": "116"
        }
      ]
    },
    {
      "id": "alg-10",
      "module": "Módulo 2 · Variables y secuencia",
      "title": "Algoritmo paso a paso",
      "sub": "Secuencia completa.",
      "xp": 20,
      "content": "<h3>Secuencia completa</h3><p>Definir datos, procesar, mostrar.</p>",
      "task": "nombre=\"Oxy\", puntos=10, puntos = puntos+5, muestra puntos.",
      "starter": "let nombre = \"Oxy\";\nlet puntos = 10;\n// actualiza y muestra\n",
      "hints": [
        "puntos = puntos + 5;",
        "console.log(puntos);"
      ],
      "solution": "let nombre = \"Oxy\";\nlet puntos = 10;\npuntos = puntos + 5;\nconsole.log(puntos);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15"
        }
      ]
    },
    {
      "id": "alg-11",
      "module": "Módulo 3 · Decisiones",
      "title": "Decisión simple",
      "sub": "Si / no.",
      "xp": 20,
      "content": "<h3>Decisión</h3><p>Un rombo representa una condición: sí o no.</p>",
      "task": "edad=18, si >=18 muestra \"Mayor\".",
      "starter": "let edad = 18;\n// decisión\n",
      "hints": [
        "if (edad >= 18)"
      ],
      "solution": "let edad = 18;\nif (edad >= 18) {\n  console.log(\"Mayor\");\n}",
      "tests": [
        {
          "name": "Mayor",
          "type": "output",
          "expected": "Mayor",
          "hint": "Mayor"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a3\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"180\" cy=\"28\" rx=\"55\" ry=\"20\"/><text class=\"fc-text\" x=\"180\" y=\"33\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"180\" y1=\"48\" x2=\"180\" y2=\"75\" marker-end=\"url(#a3)\"/>\n<rect class=\"fc-node\" x=\"105\" y=\"75\" width=\"150\" height=\"38\" rx=\"6\"/><text class=\"fc-text\" x=\"180\" y=\"99\" text-anchor=\"middle\">edad = 18</text>\n<line class=\"fc-line\" x1=\"180\" y1=\"113\" x2=\"180\" y2=\"145\" marker-end=\"url(#a3)\"/>\n<polygon class=\"fc-decision\" points=\"180,145 250,185 180,225 110,185\"/><text class=\"fc-text fc-small\" x=\"180\" y=\"189\" text-anchor=\"middle\">edad >= 18</text>\n<line class=\"fc-line\" x1=\"250\" y1=\"185\" x2=\"300\" y2=\"185\"/><line class=\"fc-line\" x1=\"300\" y1=\"185\" x2=\"300\" y2=\"240\" marker-end=\"url(#a3)\"/>\n<text class=\"fc-label\" x=\"265\" y=\"178\">Sí</text>\n<line class=\"fc-line\" x1=\"110\" y1=\"185\" x2=\"60\" y2=\"185\"/><line class=\"fc-line\" x1=\"60\" y1=\"185\" x2=\"60\" y2=\"240\" marker-end=\"url(#a3)\"/>\n<text class=\"fc-label\" x=\"78\" y=\"178\">No</text>\n<rect class=\"fc-io\" x=\"245\" y=\"240\" width=\"110\" height=\"36\" rx=\"6\"/><text class=\"fc-small\" x=\"300\" y=\"263\" text-anchor=\"middle\">\"Mayor\"</text>\n<rect class=\"fc-io\" x=\"5\" y=\"240\" width=\"110\" height=\"36\" rx=\"6\"/><text class=\"fc-small\" x=\"60\" y=\"263\" text-anchor=\"middle\">\"Menor\"</text>\n<line class=\"fc-line\" x1=\"300\" y1=\"276\" x2=\"300\" y2=\"310\"/><line class=\"fc-line\" x1=\"60\" y1=\"276\" x2=\"60\" y2=\"310\"/>\n<line class=\"fc-line\" x1=\"60\" y1=\"310\" x2=\"180\" y2=\"310\"/><line class=\"fc-line\" x1=\"300\" y1=\"310\" x2=\"180\" y2=\"310\"/>\n<line class=\"fc-line\" x1=\"180\" y1=\"310\" x2=\"180\" y2=\"330\" marker-end=\"url(#a3)\"/>\n<ellipse class=\"fc-start\" cx=\"180\" cy=\"345\" rx=\"50\" ry=\"18\"/><text class=\"fc-text\" x=\"180\" y=\"350\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-12",
      "module": "Módulo 3 · Decisiones",
      "title": "Si / si no",
      "sub": "Dos caminos.",
      "xp": 20,
      "content": "<h3>If/Else</h3><p>Dos salidas posibles.</p>",
      "task": "edad=16, si >=18 \"Mayor\" si no \"Menor\".",
      "starter": "let edad = 16;\n// if else\n",
      "hints": [
        "else"
      ],
      "solution": "let edad = 16;\nif (edad >= 18) {\n  console.log(\"Mayor\");\n} else {\n  console.log(\"Menor\");\n}",
      "tests": [
        {
          "name": "Menor",
          "type": "output",
          "expected": "Menor",
          "hint": "Menor"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a3\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"180\" cy=\"28\" rx=\"55\" ry=\"20\"/><text class=\"fc-text\" x=\"180\" y=\"33\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"180\" y1=\"48\" x2=\"180\" y2=\"75\" marker-end=\"url(#a3)\"/>\n<rect class=\"fc-node\" x=\"105\" y=\"75\" width=\"150\" height=\"38\" rx=\"6\"/><text class=\"fc-text\" x=\"180\" y=\"99\" text-anchor=\"middle\">edad = 18</text>\n<line class=\"fc-line\" x1=\"180\" y1=\"113\" x2=\"180\" y2=\"145\" marker-end=\"url(#a3)\"/>\n<polygon class=\"fc-decision\" points=\"180,145 250,185 180,225 110,185\"/><text class=\"fc-text fc-small\" x=\"180\" y=\"189\" text-anchor=\"middle\">edad >= 18</text>\n<line class=\"fc-line\" x1=\"250\" y1=\"185\" x2=\"300\" y2=\"185\"/><line class=\"fc-line\" x1=\"300\" y1=\"185\" x2=\"300\" y2=\"240\" marker-end=\"url(#a3)\"/>\n<text class=\"fc-label\" x=\"265\" y=\"178\">Sí</text>\n<line class=\"fc-line\" x1=\"110\" y1=\"185\" x2=\"60\" y2=\"185\"/><line class=\"fc-line\" x1=\"60\" y1=\"185\" x2=\"60\" y2=\"240\" marker-end=\"url(#a3)\"/>\n<text class=\"fc-label\" x=\"78\" y=\"178\">No</text>\n<rect class=\"fc-io\" x=\"245\" y=\"240\" width=\"110\" height=\"36\" rx=\"6\"/><text class=\"fc-small\" x=\"300\" y=\"263\" text-anchor=\"middle\">\"Mayor\"</text>\n<rect class=\"fc-io\" x=\"5\" y=\"240\" width=\"110\" height=\"36\" rx=\"6\"/><text class=\"fc-small\" x=\"60\" y=\"263\" text-anchor=\"middle\">\"Menor\"</text>\n<line class=\"fc-line\" x1=\"300\" y1=\"276\" x2=\"300\" y2=\"310\"/><line class=\"fc-line\" x1=\"60\" y1=\"276\" x2=\"60\" y2=\"310\"/>\n<line class=\"fc-line\" x1=\"60\" y1=\"310\" x2=\"180\" y2=\"310\"/><line class=\"fc-line\" x1=\"300\" y1=\"310\" x2=\"180\" y2=\"310\"/>\n<line class=\"fc-line\" x1=\"180\" y1=\"310\" x2=\"180\" y2=\"330\" marker-end=\"url(#a3)\"/>\n<ellipse class=\"fc-start\" cx=\"180\" cy=\"345\" rx=\"50\" ry=\"18\"/><text class=\"fc-text\" x=\"180\" y=\"350\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-13",
      "module": "Módulo 3 · Decisiones",
      "title": "Aprobar o reprobar",
      "sub": "Decisión práctica.",
      "xp": 20,
      "content": "<h3>Ejemplo real</h3>",
      "task": "nota=75, si >=60 muestra \"Aprobado\" si no \"Reprobado\".",
      "starter": "let nota = 75;\n// decision\n",
      "hints": [
        "nota >= 60"
      ],
      "solution": "let nota = 75;\nif (nota >= 60) {\n  console.log(\"Aprobado\");\n} else {\n  console.log(\"Reprobado\");\n}",
      "tests": [
        {
          "name": "Aprobado",
          "type": "output",
          "expected": "Aprobado",
          "hint": "Aprobado"
        }
      ]
    },
    {
      "id": "alg-14",
      "module": "Módulo 3 · Decisiones",
      "title": "Comparar números",
      "sub": "Mayor que.",
      "xp": 20,
      "content": "<h3>Comparación</h3>",
      "task": "a=10,b=7, si a>b muestra \"a es mayor\" si no \"b es mayor\".",
      "starter": "let a = 10;\nlet b = 7;\n// compara\n",
      "hints": [
        "a > b"
      ],
      "solution": "let a = 10;\nlet b = 7;\nif (a > b) {\n  console.log(\"a es mayor\");\n} else {\n  console.log(\"b es mayor\");\n}",
      "tests": [
        {
          "name": "a es mayor",
          "type": "output",
          "expected": "a es mayor",
          "hint": "a es mayor"
        }
      ]
    },
    {
      "id": "alg-15",
      "module": "Módulo 3 · Decisiones",
      "title": "Constante en decisión",
      "sub": "Umbral fijo.",
      "xp": 25,
      "content": "<h3>Umbral</h3><p>Usa una constante como límite.</p>",
      "task": "const MAYORIA=18, edad=20, si edad>=MAYORIA muestra \"Puede votar\".",
      "starter": "const MAYORIA = 18;\nlet edad = 20;\n// decision\n",
      "hints": [
        "edad >= MAYORIA"
      ],
      "solution": "const MAYORIA = 18;\nlet edad = 20;\nif (edad >= MAYORIA) {\n  console.log(\"Puede votar\");\n} else {\n  console.log(\"No puede votar\");\n}",
      "tests": [
        {
          "name": "Puede votar",
          "type": "output",
          "expected": "Puede votar",
          "hint": "Puede votar"
        }
      ]
    },
    {
      "id": "alg-16",
      "module": "Módulo 4 · Bucles y lógica",
      "title": "Bucle contado",
      "sub": "Repetir.",
      "xp": 25,
      "content": "<h3>Bucle</h3><p>Repite pasos mientras se cumpla una condición.</p>",
      "task": "Muestra 1,2,3 usando un for.",
      "starter": "// bucle\n",
      "hints": [
        "for",
        "i <= 3"
      ],
      "solution": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
      "tests": [
        {
          "name": "1-3",
          "type": "output",
          "expected": "1\n2\n3",
          "hint": "1 2 3"
        }
      ],
      "flowchart": "<svg viewBox=\"0 0 340 360\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs><marker id=\"a4\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L9,3 z\" class=\"fc-arrow\"/></marker></defs>\n<ellipse class=\"fc-start\" cx=\"170\" cy=\"28\" rx=\"55\" ry=\"20\"/><text class=\"fc-text\" x=\"170\" y=\"33\" text-anchor=\"middle\">Inicio</text>\n<line class=\"fc-line\" x1=\"170\" y1=\"48\" x2=\"170\" y2=\"75\" marker-end=\"url(#a4)\"/>\n<rect class=\"fc-node\" x=\"100\" y=\"75\" width=\"140\" height=\"36\" rx=\"6\"/><text class=\"fc-text\" x=\"170\" y=\"98\" text-anchor=\"middle\">i = 1</text>\n<line class=\"fc-line\" x1=\"170\" y1=\"111\" x2=\"170\" y2=\"145\" marker-end=\"url(#a4)\"/>\n<polygon class=\"fc-decision\" points=\"170,145 235,180 170,215 105,180\"/><text class=\"fc-text\" x=\"170\" y=\"184\" text-anchor=\"middle\">i <= 3</text>\n<line class=\"fc-line\" x1=\"235\" y1=\"180\" x2=\"290\" y2=\"180\"/><line class=\"fc-line\" x1=\"290\" y1=\"180\" x2=\"290\" y2=\"320\" marker-end=\"url(#a4)\"/>\n<text class=\"fc-label\" x=\"248\" y=\"173\">No</text>\n<line class=\"fc-line\" x1=\"170\" y1=\"215\" x2=\"170\" y2=\"245\" marker-end=\"url(#a4)\"/>\n<text class=\"fc-label\" x=\"178\" y=\"232\">Sí</text>\n<rect class=\"fc-io\" x=\"100\" y=\"245\" width=\"140\" height=\"36\" rx=\"6\"/><text class=\"fc-text\" x=\"170\" y=\"268\" text-anchor=\"middle\">Mostrar i</text>\n<line class=\"fc-line\" x1=\"100\" y1=\"263\" x2=\"50\" y2=\"263\"/><line class=\"fc-line\" x1=\"50\" y1=\"263\" x2=\"50\" y2=\"128\"/><line class=\"fc-line\" x1=\"50\" y1=\"128\" x2=\"170\" y2=\"128\" marker-end=\"url(#a4)\"/>\n<text class=\"fc-small\" x=\"55\" y=\"252\">i = i + 1</text>\n<ellipse class=\"fc-start\" cx=\"290\" cy=\"335\" rx=\"45\" ry=\"18\"/><text class=\"fc-text\" x=\"290\" y=\"340\" text-anchor=\"middle\">Fin</text>\n</svg>"
    },
    {
      "id": "alg-17",
      "module": "Módulo 4 · Bucles y lógica",
      "title": "Bucle con suma",
      "sub": "Acumulador.",
      "xp": 25,
      "content": "<h3>Acumulador</h3><p>Suma valores dentro de un bucle.</p>",
      "task": "Suma 1+2+3+4+5 y muestra el total (15).",
      "starter": "let suma = 0;\n// bucle\n",
      "hints": [
        "suma = suma + i"
      ],
      "solution": "let suma = 0;\nfor (let i = 1; i <= 5; i++) {\n  suma = suma + i;\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "15",
          "type": "output",
          "expected": "15",
          "hint": "15"
        }
      ]
    },
    {
      "id": "alg-18",
      "module": "Módulo 4 · Bucles y lógica",
      "title": "Tabla de multiplicar",
      "sub": "Bucle práctico.",
      "xp": 25,
      "content": "<h3>Tabla</h3>",
      "task": "Muestra la tabla del 2 (2,4,6,8,10).",
      "starter": "const NUM = 2;\n// bucle\n",
      "hints": [
        "NUM * i"
      ],
      "solution": "const NUM = 2;\nfor (let i = 1; i <= 5; i++) {\n  console.log(NUM * i);\n}",
      "tests": [
        {
          "name": "Tabla",
          "type": "output",
          "expected": "2\n4\n6\n8\n10",
          "hint": "2 4 6 8 10"
        }
      ]
    },
    {
      "id": "alg-19",
      "module": "Módulo 4 · Bucles y lógica",
      "title": "Algoritmo completo",
      "sub": "Decisión + cálculo.",
      "xp": 30,
      "content": "<h3>Completo</h3><p>Combina entrada, constante, decisión y salida.</p>",
      "task": "const LIMITE=10, valor=7; si valor < LIMITE muestra \"Dentro\" si no \"Fuera\".",
      "starter": "const LIMITE = 10;\nlet valor = 7;\n// algoritmo\n",
      "hints": [
        "valor < LIMITE"
      ],
      "solution": "const LIMITE = 10;\nlet valor = 7;\nif (valor < LIMITE) {\n  console.log(\"Dentro\");\n} else {\n  console.log(\"Fuera\");\n}",
      "tests": [
        {
          "name": "Dentro",
          "type": "output",
          "expected": "Dentro",
          "hint": "Dentro"
        }
      ]
    },
    {
      "id": "alg-20",
      "module": "Módulo 4 · Bucles y lógica",
      "title": "Reto final: algoritmo",
      "sub": "Todo junto.",
      "xp": 30,
      "content": "<h3>Reto final</h3><p>Crea un algoritmo que calcule total con descuento.</p>",
      "task": "const DESCUENTO=10, precio=100, total=precio-DESCUENTO; muestra total.",
      "starter": "// reto final\n",
      "hints": [
        "precio - DESCUENTO"
      ],
      "solution": "const DESCUENTO = 10;\nlet precio = 100;\nlet total = precio - DESCUENTO;\nconsole.log(total);",
      "tests": [
        {
          "name": "90",
          "type": "output",
          "expected": "90",
          "hint": "90"
        }
      ]
    },
    {
      "id": "alg-21",
      "module": "Módulo 5 · Funciones",
      "title": "Algoritmo con función",
      "sub": "Reutiliza pasos.",
      "xp": 20,
      "content": "<h3>Función</h3><p>Una función empaqueta un algoritmo reutilizable.</p>",
      "task": "Crea saludar() que muestre Hola y llámala.",
      "starter": "// función\n",
      "hints": [
        "function saludar"
      ],
      "solution": "function saludar() {\n  console.log(\"Hola\");\n}\nsaludar();",
      "tests": [
        {
          "name": "Hola",
          "type": "output",
          "expected": "Hola",
          "hint": "Hola"
        }
      ]
    },
    {
      "id": "alg-22",
      "module": "Módulo 5 · Funciones",
      "title": "Parámetro",
      "sub": "Entrada de función.",
      "xp": 20,
      "content": "<h3>Parámetro</h3>",
      "task": "saludar(nombre) muestra Hola Ana.",
      "starter": "// función\n",
      "hints": [
        "nombre"
      ],
      "solution": "function saludar(nombre) {\n  console.log(\"Hola \" + nombre);\n}\nsaludar(\"Ana\");",
      "tests": [
        {
          "name": "Hola Ana",
          "type": "output",
          "expected": "Hola Ana",
          "hint": "Hola Ana"
        }
      ]
    },
    {
      "id": "alg-23",
      "module": "Módulo 5 · Funciones",
      "title": "Return",
      "sub": "Salida de función.",
      "xp": 20,
      "content": "<h3>Return</h3>",
      "task": "doble(n) devuelve n*2. Muestra doble(5).",
      "starter": "// función\n",
      "hints": [
        "return"
      ],
      "solution": "function doble(n) {\n  return n * 2;\n}\nconsole.log(doble(5));",
      "tests": [
        {
          "name": "10",
          "type": "output",
          "expected": "10",
          "hint": "10"
        }
      ]
    },
    {
      "id": "alg-24",
      "module": "Módulo 5 · Funciones",
      "title": "Función suma",
      "sub": "Dos entradas.",
      "xp": 25,
      "content": "<h3>Suma</h3>",
      "task": "sumar(a,b) devuelve suma. Muestra sumar(3,4).",
      "starter": "// función\n",
      "hints": [
        "return a + b"
      ],
      "solution": "function sumar(a, b) {\n  return a + b;\n}\nconsole.log(sumar(3, 4));",
      "tests": [
        {
          "name": "7",
          "type": "output",
          "expected": "7",
          "hint": "7"
        }
      ]
    },
    {
      "id": "alg-25",
      "module": "Módulo 5 · Funciones",
      "title": "Algoritmo reutilizable",
      "sub": "Aplicación.",
      "xp": 25,
      "content": "<h3>Aplicar</h3>",
      "task": "Función esMayor(edad) devuelve true/false; muestra esMayor(20).",
      "starter": "// función\n",
      "hints": [
        "return"
      ],
      "solution": "function esMayor(edad) {\n  return edad >= 18;\n}\nconsole.log(esMayor(20));",
      "tests": [
        {
          "name": "true",
          "type": "output",
          "expected": "true",
          "hint": "true"
        }
      ]
    },
    {
      "id": "alg-26",
      "module": "Módulo 6 · Arrays",
      "title": "Lista",
      "sub": "Estructura de datos.",
      "xp": 15,
      "content": "<h3>Array</h3>",
      "task": "Crea array con 1,2,3 y muestra el primero.",
      "starter": "// array\n",
      "hints": [
        "[0]"
      ],
      "solution": "let nums = [1,2,3];\nconsole.log(nums[0]);",
      "tests": [
        {
          "name": "1",
          "type": "output",
          "expected": "1",
          "hint": "1"
        }
      ]
    },
    {
      "id": "alg-27",
      "module": "Módulo 6 · Arrays",
      "title": "Recorrer lista",
      "sub": "Bucle + array.",
      "xp": 20,
      "content": "<h3>Recorrer</h3>",
      "task": "Muestra cada elemento de [\"A\",\"B\",\"C\"].",
      "starter": "let letras = [\"A\",\"B\",\"C\"];\n// recorre\n",
      "hints": [
        "letras.length"
      ],
      "solution": "let letras = [\"A\",\"B\",\"C\"];\nfor (let i = 0; i < letras.length; i++) {\n  console.log(letras[i]);\n}",
      "tests": [
        {
          "name": "ABC",
          "type": "output",
          "expected": "A\nB\nC",
          "hint": "A B C"
        }
      ]
    },
    {
      "id": "alg-28",
      "module": "Módulo 6 · Arrays",
      "title": "Buscar mayor",
      "sub": "Algoritmo.",
      "xp": 25,
      "content": "<h3>Máximo</h3><p>Recorre y compara para hallar el mayor.</p>",
      "task": "Encuentra el mayor en [3,9,5] y muéstralo.",
      "starter": "let nums = [3,9,5];\nlet max = nums[0];\n// busca\n",
      "hints": [
        "if"
      ],
      "solution": "let nums = [3,9,5];\nlet max = nums[0];\nfor (let i = 1; i < nums.length; i++) {\n  if (nums[i] > max) { max = nums[i]; }\n}\nconsole.log(max);",
      "tests": [
        {
          "name": "9",
          "type": "output",
          "expected": "9",
          "hint": "9"
        }
      ]
    },
    {
      "id": "alg-29",
      "module": "Módulo 6 · Arrays",
      "title": "Contar pares",
      "sub": "Condición + bucle.",
      "xp": 25,
      "content": "<h3>Contar</h3>",
      "task": "Cuenta cuántos números pares hay en [1,2,3,4] (respuesta 2).",
      "starter": "let nums = [1,2,3,4];\nlet pares = 0;\n// cuenta\n",
      "hints": [
        "% 2"
      ],
      "solution": "let nums = [1,2,3,4];\nlet pares = 0;\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] % 2 === 0) { pares = pares + 1; }\n}\nconsole.log(pares);",
      "tests": [
        {
          "name": "2",
          "type": "output",
          "expected": "2",
          "hint": "2"
        }
      ]
    },
    {
      "id": "alg-30",
      "module": "Módulo 6 · Arrays",
      "title": "Suma de lista",
      "sub": "Acumulador.",
      "xp": 25,
      "content": "<h3>Sumar</h3>",
      "task": "Suma [5,10,15] y muestra 30.",
      "starter": "let nums = [5,10,15];\nlet suma = 0;\n// suma\n",
      "hints": [
        "suma"
      ],
      "solution": "let nums = [5,10,15];\nlet suma = 0;\nfor (let i = 0; i < nums.length; i++) {\n  suma = suma + nums[i];\n}\nconsole.log(suma);",
      "tests": [
        {
          "name": "30",
          "type": "output",
          "expected": "30",
          "hint": "30"
        }
      ]
    }
  ]
};

window.OXYLAB_DEFAULT_TRACK = 'js';
