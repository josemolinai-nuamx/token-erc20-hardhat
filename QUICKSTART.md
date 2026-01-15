# Guía Rápida: TokenSimple Hardhat v2

Una guía de referencia rápida para empezar con el proyecto TokenSimple.

## Primeros Pasos (5 minutos)

### 1. Instalar dependencias
```bash
npm install
```

### 2. Compilar el contrato
```bash
npm run compile
```

### 3. Ejecutar tests
```bash
npm test
```

**Output esperado**: `21 passing`

---

## Comandos Principales

```bash
# Compilar contrato
npm run compile

# Ejecutar todos los tests
npm test

# Ejecutar tests con salida detallada
npm run test:verbose

# Iniciar nodo Hardhat local (accesible en http://localhost:8545)
npm run node

# Desplegar en Hardhat Network local
npm run deploy

# Desplegar en red configurada (requiere setup avanzado)
npm run deploy:local

# Limpiar artefactos generados
npm run clean
```

---

## Verificar Node.js y npm

```bash
node --version   # Debe ser v22.x.x
npm --version    # Debe ser v10.x.x o superior
```

---

## Estructura del Proyecto

```
contracts/                      # Contratos Solidity
├── TokenSimple.sol             # Contrato ERC20 principal

test/                           # Tests (Mocha + Chai)
├── TokenSimple.test.js         # Suite de 21 tests

ignition/                       # Modules de deployment
├── modules/
    └── TokenSimple.js          # Módulo de Ignition

hardhat.config.js               # Configuración de Hardhat
package.json                    # Dependencias y scripts
README.md                       # Documentación completa
QUICKSTART.md                   # Esta guía
```

---

## Compilación y Errores Comunes

### Compilar con éxito
```bash
npm run compile
# Output: Compiled 1 Solidity file successfully
```

### Error: No module found
```bash
npm install
```

### Error: Solidity version mismatch
- Verificar `hardhat.config.js`: `solidity: "0.8.20"`
- Verificar `TokenSimple.sol`: `pragma solidity ^0.8.20;`

---

## Testing

### Ejecutar todos los tests
```bash
npm test
```

### Tests incluidos (21 total)

| Categoría | Tests | Ejemplos |
|-----------|-------|----------|
| Metadata | 4 | nombre, símbolo, decimales, supply |
| Balance | 2 | balance inicial, balance nuevo |
| Transfer | 3 | transferencia, validaciones |
| Approve | 2 | aprobación, validaciones |
| TransferFrom | 5 | transferencia con allowance |
| IncreaseAllowance | 2 | incremento, validaciones |
| DecreaseAllowance | 3 | decremento, validaciones |

---

## Información del Contrato

### Metadata
- **Nombre**: Educativo Token
- **Símbolo**: EDU
- **Decimales**: 18
- **Supply Inicial**: 1,000,000 EDU

### Funciones Principales

```javascript
// Transferencia
transfer(address to, uint256 amount) → bool

// Aprobación
approve(address spender, uint256 amount) → bool

// Transferencia con allowance
transferFrom(address from, address to, uint256 amount) → bool

// Allowance helper
increaseAllowance(address spender, uint256 addedValue) → bool
decreaseAllowance(address spender, uint256 subtractedValue) → bool
```

### Eventos
```javascript
Transfer(address indexed from, address indexed to, uint256 value)
Approval(address indexed owner, address indexed spender, uint256 value)
```

---

## Uso en Consola Hardhat

### Iniciar consola
```bash
npx hardhat console
```

### Desplegar y usar el contrato
```javascript
// Obtener el contrato
const TokenSimple = await ethers.getContractFactory("TokenSimple");
const token = await TokenSimple.deploy(1000000n);

// Obtener supply total
const supply = await token.totalSupply();
console.log(supply); // BigInt con 18 decimales

// Transferir 100 EDU
const amount = 100n * 10n ** 18n;
await token.transfer("0x123...", amount);

// Salir
process.exit(0);
```

---

## Deployment Rápido

### Red Local Hardhat
```bash
npm run deploy
```

**Flujo**:
1. Inicia red local Hardhat
2. Despliega TokenSimple con 1,000,000 EDU
3. Imprime dirección del contrato
4. Guarda info en `ignition/deployments/`

---

## Carpetas Generadas (después de compilar)

```
artifacts/              # Compilados (ABI, bytecode)
cache/                  # Cache de Hardhat
node_modules/           # Dependencias (no commitear)
ignition/deployments/   # Info de deployments (generada)
```

### Limpiar archivos generados
```bash
npm run clean
```

---

## Git y Control de Versión

### Archivos a ignorar
```
node_modules/
artifacts/
cache/
ignition/deployments/
.env
.env.local
```

**El archivo `.gitignore` ya está configurado.**

### Clonar proyecto después
```bash
git clone <url>
cd token-erc20-hardhat
npm install
npm test
```

---

## Problemas y Soluciones

| Problema | Solución |
|----------|----------|
| `Cannot find module 'hardhat'` | `npm install` |
| Tests fallan | `npm run clean && npm test` |
| Compilación lenta | Primera ejecución descarga compilador |
| Puerto 8545 ocupado | `npm run node -- --port 9000` |
| Out of memory | Aumentar: `node --max-old-space-size=4096` |

---

## Próximos Pasos

1. **Leer** [README.md](README.md) para documentación completa
2. **Estudiar** [test/TokenSimple.test.js](test/TokenSimple.test.js) para ejemplos
3. **Explorar** [contracts/TokenSimple.sol](contracts/TokenSimple.sol) para entender código
4. **Experimentar** en consola Hardhat con el contrato

---

## Referencias

- [Hardhat Official Docs](https://hardhat.org)
- [ERC20 Standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solidity Docs](https://docs.soliditylang.org)
- [ethers.js Docs](https://docs.ethers.org/v6)

---

**¿Preguntas?** Revisar `README.md` para documentación detallada.
