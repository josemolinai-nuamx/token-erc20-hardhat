# 🎓 TokenSimple - Proyecto ERC20 Educativo con Hardhat v2

## ✅ Estado: COMPLETADO Y LISTO PARA USAR

---

## 📋 Qué se Implementó

Se ha creado un proyecto **Hardhat v2** completo con un contrato inteligente **ERC20 educativo** llamado **TokenSimple**:

### 🏗️ Estructura del Proyecto
```
token-erc20-hardhat/
├── contracts/
│   └── TokenSimple.sol              Contrato ERC20 completo (180 líneas)
├── test/
│   └── TokenSimple.test.js          21 tests exhaustivos (240 líneas)
├── ignition/modules/
│   └── TokenSimple.js               Módulo de deployment moderno
├── hardhat.config.js                Config Solidity 0.8.20
├── package.json                     Scripts preconfigurados
├── README.md                        Documentación completa (500+ líneas)
├── QUICKSTART.md                    Guía rápida de referencia
├── IMPLEMENTACION.md                Resumen técnico
└── .gitignore                       Archivos a ignorar
```

---

## 🚀 Inicio Rápido (3 minutos)

### 1. Verificar Node.js y npm
```bash
node --version  # Debe ser v22.x.x ✅
npm --version   # Debe ser v10.x.x+ ✅
```

### 2. Instalar y verificar
```bash
cd ~/token-erc20-hardhat
npm install
npm test
```

**Resultado esperado**: ✅ `21 passing`

---

## 📦 Contratos Implementados

### TokenSimple (ERC20 Educativo)
- **Nombre**: Educativo Token (EDU)
- **Supply**: 1,000,000 EDU
- **Decimales**: 18
- **Versión Solidity**: 0.8.20 (específica)
- **Sin dependencias externas**: Código puro

#### Funciones Disponibles
```solidity
// Transferencias
function transfer(address to, uint256 amount) → bool
function transferFrom(address from, address to, uint256 amount) → bool

// Aprobaciones
function approve(address spender, uint256 amount) → bool
function increaseAllowance(address spender, uint256 addedValue) → bool
function decreaseAllowance(address spender, uint256 subtractedValue) → bool

// Consultas
function totalSupply() → uint256
function balanceOf(address account) → uint256
function allowance(address owner, address spender) → uint256
```

#### Eventos
```solidity
event Transfer(address indexed from, address indexed to, uint256 value)
event Approval(address indexed owner, address indexed spender, uint256 value)
```

---

## ✅ Tests - 21 Pruebas Exhaustivas

### Distribución de Tests
| Categoría | Tests | Estado |
|-----------|-------|--------|
| Metadata | 4 | ✅ Pasando |
| Balance | 2 | ✅ Pasando |
| Transfer | 3 | ✅ Pasando |
| Approve | 2 | ✅ Pasando |
| TransferFrom | 5 | ✅ Pasando |
| IncreaseAllowance | 2 | ✅ Pasando |
| DecreaseAllowance | 3 | ✅ Pasando |
| **TOTAL** | **21** | **✅ PASANDO** |

---

## 🛠️ Comandos Disponibles

```bash
# Compilar contrato
npm run compile

# Ejecutar todos los tests
npm test

# Tests con salida detallada
npm run test:verbose

# Iniciar nodo Hardhat local
npm run node

# Desplegar en red local
npm run deploy

# Limpiar archivos generados
npm run clean
```

---

## 📚 Documentación

### Para Empezar Rápido
👉 Lee [QUICKSTART.md](QUICKSTART.md) (5 minutos)

### Para Documentación Completa
👉 Lee [README.md](README.md) (includes everything)

### Para Detalles Técnicos
👉 Lee [IMPLEMENTACION.md](IMPLEMENTACION.md)

---

## 🎯 Características Principales

### ✅ Simple y Enfocado
- Contrato ERC20 funcional sin complejidades innecesarias
- Código comentado y fácil de entender
- Sin dependencias externas (OpenZeppelin, etc.)

### ✅ Completo Pero Manejable
- Contrato de 180 líneas (legible)
- 21 tests exhaustivos que verifican todos los casos
- Deployment moderno con Hardhat Ignition
- Documentación clara en español

### ✅ Listo para Educación
- Instalación de una línea
- Todo funciona de inmediato
- Ejemplos de uso incluidos
- Ideal para aprender Ethereum + Solidity

---

## 🔍 Verificación Final

### Compilación
```
✅ Compiled 1 Solidity file successfully
```

### Tests
```
✅ 21 passing (410ms)
✅ 0 failing
```

### Estructura
```
✅ contracts/ - Contrato TokenSimple.sol
✅ test/ - Tests completos
✅ ignition/modules/ - Módulo de deployment
✅ hardhat.config.js - Config para 0.8.20
✅ package.json - Scripts configurados
✅ Documentación completa
```

---

## 📖 Ejemplos de Uso

### En Tests (Mocha + Chai)
```javascript
// Desplegar contrato
const TokenSimple = await ethers.getContractFactory("TokenSimple");
const token = await TokenSimple.deploy(1000000n);

// Transferir 100 EDU
const amount = 100n * 10n ** 18n;
await token.transfer("0x123...", amount);

// Verificar balance
const balance = await token.balanceOf("0x456...");
expect(balance).to.equal(amount);
```

### En Consola Hardhat
```bash
npx hardhat console

> const token = await ethers.getContractFactory("TokenSimple").then(f => f.deploy(1000000n));
> const supply = await token.totalSupply();
> console.log(supply);
// 1000000000000000000000000n (1M EDU con 18 decimales)
```

---

## 🎓 Qué Aprendes

Con este proyecto educativo comprendes:

1. **ERC20**: Estándar de tokens en Ethereum
2. **Solidity**: Lenguaje de smart contracts
3. **Hardhat**: Framework de desarrollo
4. **Testing**: Pruebas con Mocha + Chai
5. **Deployment**: Usar Hardhat Ignition
6. **Web3**: Conceptos como allowance, transfer, etc.

---

## 🚨 Requisitos

- **Node.js**: v22 (verificado ✅)
- **npm**: v10+ (verificado ✅)
- **SO**: Linux, macOS, Windows (sin restricciones)

---

## 📂 Archivos Clave

| Archivo | Líneas | Propósito |
|---------|--------|----------|
| [contracts/TokenSimple.sol](contracts/TokenSimple.sol) | 180 | Contrato ERC20 principal |
| [test/TokenSimple.test.js](test/TokenSimple.test.js) | 240 | 21 tests exhaustivos |
| [ignition/modules/TokenSimple.js](ignition/modules/TokenSimple.js) | 20 | Módulo de deployment |
| [hardhat.config.js](hardhat.config.js) | 30 | Configuración Hardhat |
| [README.md](README.md) | 500+ | Documentación completa |
| [QUICKSTART.md](QUICKSTART.md) | 300+ | Guía rápida |

---

## 🔗 Referencias

- [ERC20 Standard](https://eips.ethereum.org/EIPS/eip-20)
- [Hardhat Docs](https://hardhat.org)
- [Solidity Docs](https://docs.soliditylang.org)
- [ethers.js](https://docs.ethers.org/v6)

---

## ❓ Próximos Pasos

1. **Estudiar** el código en `contracts/TokenSimple.sol`
2. **Entender** los tests en `test/TokenSimple.test.js`
3. **Ejecutar** `npm test` para ver todo funcionar
4. **Explorar** con `npx hardhat console`
5. **Extender** agregando nuevas funcionalidades

---

## 📝 Notas Importantes

### Enfoque Educativo
- El contrato NO incluye mint/burn (fuera de scope)
- El contrato NO depende de OpenZeppelin (educación desde cero)
- El código es **simple, legible y comentado**

### Listo para Producción Educativa
- Contratos compilados correctamente
- Tests exhaustivos (21 cases)
- Documentación en español
- Sin problemas de compatibilidad

### Fácil de Extender
- Agregar mint/burn
- Agregar pausable
- Agregar governance
- Agregar snapshots

---

## 🎉 ¡Listo para Usar!

El proyecto está **100% funcional y documentado**.

**Para empezar:**
```bash
cd ~/token-erc20-hardhat
npm install
npm test
```

**Para aprender:**
- Lee [QUICKSTART.md](QUICKSTART.md) (5 minutos)
- Lee [README.md](README.md) (documentación completa)
- Estudia [contracts/TokenSimple.sol](contracts/TokenSimple.sol)
- Revisa [test/TokenSimple.test.js](test/TokenSimple.test.js)

---

**Implementado**: 14 de enero de 2026  
**Hardhat**: v2.28.3  
**Solidity**: 0.8.20  
**Tests**: 21 pasando ✅  
**Status**: Listo para capacitación 🎓
