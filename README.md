# TokenSimple - Contrato ERC20 Educativo con Hardhat v2

Proyecto educativo de implementación simplificada de un token ERC20 utilizando Solidity 0.8.20 y Hardhat v2 para fines de capacitación.

## Descripción

**TokenSimple** es un contrato inteligente que implementa el estándar ERC20 de forma educativa y simplificada, ideal para aprender sobre:

- Tokens en Ethereum (estándar ERC20)
- Funcionalidad de transferencias
- Sistema de aprobaciones (allowance)
- Desarrollo con Hardhat v2
- Testing de contratos inteligentes
- Deployment con Hardhat Ignition

### Características del Contrato

- ✅ **Nombre**: Educativo Token (EDU)
- ✅ **Supply inicial**: 1,000,000 tokens
- ✅ **Decimales**: 18 (estándar ERC20)
- ✅ **Sin dependencias externas**: Implementación pura de ERC20
- ✅ **Funcionalidad completa**: transfer, approve, transferFrom, increaseAllowance, decreaseAllowance

### Diferencias respecto a ERC20 estándar

- Sin safe math: Solidity 0.8+ incluye overflow/underflow checks automáticos
- Sin mint/burn: Funcionalidades limitadas a capacitación
- Interfaz simplificada pero totalmente funcional
- Código bien documentado con comentarios explicativos

---

## Requisitos Previos

### Sistema
- **Node.js**: v22 (compatible con Hardhat v2)
- **npm**: v10+ (para gestionar dependencias)
- **SO soportado**: Linux, macOS, Windows

### Verificar instalación

```bash
node --version  # Debe ser v22.x.x
npm --version   # Debe ser v10.x.x
```

---

## Instalación

### 1. Clonar o descargar el proyecto

```bash
cd ~/token-erc20-hardhat
```

### 2. Instalar dependencias

```bash
npm install
```

Esto instalará:
- `hardhat@2`: Framework de desarrollo
- `@nomicfoundation/hardhat-toolbox`: Herramientas recomendadas (ethers.js, mocha, chai)
- `@nomicfoundation/hardhat-ignition`: Sistema de deployment declarativo
- `@nomicfoundation/hardhat-ignition-ethers`: Integración de Ignition con ethers.js
- `ethers`: Librería para interactuar con contratos Ethereum
- `dotenv`: Gestión de variables de entorno

> 💡 **Nota:** `hardhat-toolbox` declara `hardhat-ignition` como *peer dependency*, por lo que se incluyen explícitamente en `package.json` para garantizar su instalación correcta.

---

## Estructura del Proyecto

```
token-erc20-hardhat/
├── contracts/                          # Contratos Solidity
│   └── TokenSimple.sol                 # Contrato ERC20 educativo
├── test/                               # Tests Mocha + Chai
│   └── TokenSimple.test.js             # Suite completa de tests
├── ignition/                           # Módulos de deployment (Hardhat Ignition)
│   └── modules/
│       └── TokenSimple.js              # Módulo de deployment
├── artifacts/                          # Compilados (generado automáticamente)
├── cache/                              # Cache de Hardhat (generado automáticamente)
├── node_modules/                       # Dependencias npm (generado automáticamente)
├── hardhat.config.js                   # Configuración de Hardhat
├── package.json                        # Dependencias del proyecto
├── package-lock.json                   # Versiones exactas de dependencias
└── README.md                           # Este archivo

```

---

## Configuración (hardhat.config.js)

El archivo `hardhat.config.js` contiene:

- **Solidity**: Versión 0.8.20 con optimizador activado
- **Networks**: Hardhat Network (local) y localhost
- **Paths**: Rutas personalizadas para contratos, tests y artefactos
- **Mocha**: Timeout de 40 segundos para tests

---

## Compilación

### Compilar el contrato

```bash
npx hardhat compile
```

**Output esperado:**
```
Compiled 1 Solidity file successfully
```

**Qué sucede:**
1. Descarga el compilador Solidity 0.8.20 si no existe
2. Compila `TokenSimple.sol` con optimizaciones
3. Genera artefactos en `artifacts/contracts/TokenSimple.sol/`

### Artefactos generados

En `artifacts/contracts/TokenSimple.sol/` se crean archivos JSON con:
- **ABI** (Application Binary Interface): Interface para interactuar con el contrato
- **Bytecode**: Código compilado para Ethereum
- **Metadata**: Información del compilador

---

## Testing

### Ejecutar todos los tests

```bash
npm test
```

O equivalentemente:

```bash
npx hardhat test
```

### Tests incluidos

La suite `test/TokenSimple.test.js` contiene **24 tests** organizados en 7 categorías:

#### 1. **Metadata** (4 tests)
- ✅ Nombre del token: "Educativo Token"
- ✅ Símbolo: "EDU"
- ✅ Decimales: 18
- ✅ Supply total: 1,000,000 * 10^18

#### 2. **Balance** (2 tests)
- ✅ Owner recibe todo el supply inicial
- ✅ Dirección nueva tiene balance 0

#### 3. **Transfer** (3 tests)
- ✅ Transferencia correcta de tokens
- ✅ Falla: transferencia a zero address
- ✅ Falla: balance insuficiente

#### 4. **Approve** (2 tests)
- ✅ Aprobación correcta de allowance
- ✅ Falla: aprobación a zero address

#### 5. **TransferFrom** (5 tests)
- ✅ TransferFrom con allowance suficiente
- ✅ Falla: allowance insuficiente
- ✅ Falla: balance insuficiente
- ✅ Falla: transferencia desde zero address
- ✅ Falla: transferencia a zero address

#### 6. **IncreaseAllowance** (2 tests)
- ✅ Incremento correcto de allowance
- ✅ Falla: incremento a zero address

#### 7. **DecreaseAllowance** (3 tests)
- ✅ Decremento correcto de allowance
- ✅ Falla: decremento superior al allowance
- ✅ Falla: decremento a zero address

### Output esperado

```
TokenSimple
  Metadata
    ✓ Debe tener nombre correcto
    ✓ Debe tener símbolo correcto
    ✓ Debe tener 18 decimales
    ✓ Debe tener supply total correcto
  Balance
    ✓ Owner debe tener todo el supply inicial
    ✓ Dirección nueva debe tener balance 0
  Transfer
    ✓ Debe transferir tokens correctamente
    ✓ Debe fallar si se intenta transferir a zero address
    ✓ Debe fallar si no hay suficiente balance
  [... 15 tests adicionales ...]

24 passing (XXXms)
```

---

## Deployment

### En la Red Local de Hardhat

```bash
npx hardhat ignition deploy ./ignition/modules/TokenSimple.js
```

**Flujo de deployment:**
1. Inicia la red Hardhat local
2. Despliega el contrato TokenSimple con 1,000,000 EDU
3. Muestra la dirección del contrato deployado
4. Guarda información en `ignition/deployments/`

**Output esperado:**
```
Hardhat Ignition 0.15.X

Deploying [ TokenSimpleModule ]

Sending deployment transaction [ TokenSimple ]
Waiting for confirmations (1 confirmations, timeout: 40000ms)
```

> ⚠️ **Nota:** Este comando usa la red Hardhat en memoria (efímera). El contrato se despliega correctamente pero se pierde al terminar el comando. Para un deployment persistente, ver la siguiente sección.

### Deployment Local Persistente (Recomendado para desarrollo)

Para mantener el contrato desplegado mientras desarrollas, necesitas ejecutar un nodo Hardhat persistente.

#### Paso 1: Iniciar el nodo local

En una **Terminal 1**, inicia el nodo:

```bash
npm run node
```

**Output esperado:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========

WARNING: These accounts, and their private keys, are publicly known.
Any funds sent to them on Mainnet or any other live network WILL BE LOST.

Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d

... (18 cuentas adicionales)
```

> 💡 **Importante:** No cierres esta terminal. El nodo debe permanecer activo.

#### Paso 2: Desplegar el contrato

En una **Terminal 2** (nueva terminal), ejecuta el deployment:

```bash
npm run deploy:local
```

O usando el comando completo:

```bash
npx hardhat ignition deploy ./ignition/modules/TokenSimple.js --network localhost
```

**Output esperado:**
```
Hardhat Ignition 🚀

Deploying [ TokenSimpleModule ]

Batch #1
  Executed TokenSimpleModule#TokenSimple

[ TokenSimpleModule ] successfully deployed 🚀

Deployed Addresses

TokenSimpleModule#TokenSimple - 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

#### Paso 3: Interactuar con el contrato

Con el nodo activo, puedes usar la consola de Hardhat:

```bash
npx hardhat console --network localhost
```

```javascript
// En la consola de Hardhat
const token = await ethers.getContractAt("TokenSimple", "0x5FbDB2315678afecb367f032d93F642f64180aa3");
await token.name();        // 'EduToken'
await token.symbol();      // 'EDU'
await token.totalSupply(); // 1000000n
```

#### Diferencia entre redes

| Red | Comando | Persistencia | Uso recomendado |
|-----|---------|--------------|------------------|
| `hardhat` (default) | `npm run deploy` | ❌ Efímera | Tests rápidos |
| `localhost` | `npm run deploy:local` | ✅ Persistente* | Desarrollo interactivo |
| `sepolia` | `--network sepolia` | ✅ Permanente | Deploy real en testnet |

\* *Mientras el nodo esté activo. Al reiniciar el nodo, se pierde el estado.*

#### Cuentas de prueba disponibles

El nodo Hardhat provee 20 cuentas pre-fondeadas con 10,000 ETH cada una. Las primeras 3:

| # | Dirección | Clave Privada |
|---|-----------|---------------|
| 0 | `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266` | `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80` |
| 1 | `0x70997970C51812dc3A010C7d01b50e0d17dc79C8` | `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d` |
| 2 | `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC` | `0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a` |

> ⚠️ **NUNCA** uses estas claves en redes reales (mainnet). Son públicas y cualquier fondo enviado será robado.

#### Conectar MetaMask al nodo local

1. **Agregar red personalizada en MetaMask:**
   - Nombre: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Símbolo: `ETH`

2. **Importar cuenta de prueba:**
   - Copiar una clave privada de la tabla anterior
   - En MetaMask: *Importar cuenta* → Pegar clave privada

3. **Agregar token EDU:**
   - En MetaMask: *Importar tokens*
   - Dirección del contrato: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
   - MetaMask detectará automáticamente el símbolo y decimales

---

## Uso del Contrato (Guía Educativa)

### Desplegar y obtener instancia

```javascript
// En tests o scripts
const TokenSimple = await ethers.getContractFactory("TokenSimple");
const token = await TokenSimple.deploy(1000000n);
const address = await token.getAddress();

console.log("Token deployado en:", address);
```

### Consultar metadata

```javascript
const name = await token.name();           // "Educativo Token"
const symbol = await token.symbol();       // "EDU"
const decimals = await token.decimals();   // 18
const supply = await token.totalSupply();  // 1000000000000000000000000
```

### Transferir tokens

```javascript
// Transfer de 100 EDU a una dirección
const amount = 100n * 10n ** 18n;  // 100 EDU con decimales
const tx = await token.transfer(recipientAddress, amount);
await tx.wait();

console.log("Transferencia completada");
```

### Sistema de Aprobaciones

```javascript
// Paso 1: Owner aprueba al spender
const allowanceAmount = 500n * 10n ** 18n;  // 500 EDU
const approveTx = await token.approve(spenderAddress, allowanceAmount);
await approveTx.wait();

// Paso 2: Spender usa el allowance con transferFrom
const transferAmount = 200n * 10n ** 18n;  // 200 EDU
const transferTx = await token
  .connect(spenderSigner)
  .transferFrom(ownerAddress, recipientAddress, transferAmount);
await transferTx.wait();

console.log("TransferFrom completado");
```

### Incrementar/Decrementar Allowance

```javascript
// Incrementar allowance en 100 EDU
const addedValue = 100n * 10n ** 18n;
const increaseTx = await token.increaseAllowance(spenderAddress, addedValue);
await increaseTx.wait();

// Decrementar allowance en 50 EDU
const subtractedValue = 50n * 10n ** 18n;
const decreaseTx = await token.decreaseAllowance(spenderAddress, subtractedValue);
await decreaseTx.wait();
```

---

## Comandos Útiles de Hardhat

| Comando | Descripción |
|---------|-------------|
| `npx hardhat compile` | Compilar contratos |
| `npm test` | Ejecutar tests |
| `npx hardhat node` | Iniciar red Hardhat local |
| `npx hardhat console` | Consola interactiva de Hardhat |
| `npx hardhat clean` | Limpiar cache y artifacts |
| `npx hardhat ignition deploy ./ignition/modules/TokenSimple.js` | Desplegar contrato |
| `npx hardhat help` | Ver todos los comandos disponibles |

---

## Solución de Problemas

### Error HH303: "Unrecognized task 'ignition'"

**Causa**: Las dependencias de Hardhat Ignition no están correctamente instaladas. El paquete `hardhat-toolbox` declara `hardhat-ignition` como *peer dependency*, lo que puede causar que no se instale automáticamente.

**Solución 1** - Reinstalación limpia (recomendada):

```bash
rm -rf node_modules package-lock.json
npm install
```

**Solución 2** - Instalar explícitamente las dependencias:

```bash
npm install --save-dev @nomicfoundation/hardhat-ignition @nomicfoundation/hardhat-ignition-ethers
```

**Verificar** que el comando ignition está disponible:

```bash
npx hardhat --help | grep ignition
```

### Error: "Cannot find module '@nomicfoundation/hardhat-toolbox'"

**Solución**: Ejecutar `npm install`

```bash
npm install
```

### Error: "You must install hardhat to use @nomicfoundation/hardhat-toolbox"

**Solución**: Los plugins necesitan Hardhat instalado

```bash
npm install --save-dev hardhat
```

### Error: Contrato no se compila (Versión de Solidity)

**Causa**: Mismatch entre versión en `hardhat.config.js` y pragma en contrato

**Solución**: Verificar que ambos especifiquen versión 0.8.20:

```bash
# En hardhat.config.js
solidity: "0.8.20"

# En TokenSimple.sol
pragma solidity ^0.8.20;
```

### Error: "Module not found" al ejecutar tests

**Solución**: Asegurar que el archivo `test/TokenSimple.test.js` existe y está en la ruta correcta

### Tests fallan aleatoriamente

**Causa**: Timeout bajo (valor por defecto 40s en mocha)

**Solución**: Aumentar timeout en `hardhat.config.js`:

```javascript
mocha: {
  timeout: 60000,  // 60 segundos
}
```

---

## Estructura de Archivos Generados

### Después de `npm install`

```
node_modules/          (todas las dependencias - NO commitear a git)
package-lock.json      (versiones exactas de dependencias)
```

### Después de `npx hardhat compile`

```
artifacts/
├── contracts/
│   └── TokenSimple.sol/
│       ├── TokenSimple.json    (ABI + bytecode + metadata)
│       └── IERC20.json          (Interfaz compilada)
├── @nomicfoundation/hardhat-ignition/ (librerías internas)
└── ...

cache/                 (cache interno de Hardhat)
```

### Después de `npx hardhat ignition deploy`

```
ignition/
└── deployments/
    ├── chain-31337/             (Hardhat Network)
    │   └── deployed_addresses.json
    ├── chain-1/                 (Mainnet, si se deployment allá)
    └── ...
```

---

## Mejores Prácticas Educativas

### 1. **Siempre compilar antes de testear**
```bash
npx hardhat compile && npm test
```

### 2. **Revisar eventos emitidos**
El contrato emite eventos `Transfer` y `Approval`. Los tests verifican que se emiten correctamente.

### 3. **Entender el sistema de decimales**
- 1 EDU = 10^18 unidades pequeñas
- Siempre usar BigInt (`100n * 10n ** 18n`) para cálculos

### 4. **Validaciones en el contrato**
Cada función valida:
- No transferencias a zero address
- Balance suficiente
- Allowance suficiente
- Estas validaciones protegen la integridad del contrato

### 5. **Seguridad (aunque es educativo)**
- Solidity 0.8+ previene overflow/underflow automáticamente
- No hay funciones administrativas peligrosas (mint/burn ilimitado)
- Código simple y auditable

---

## Próximos Pasos (Extensiones Educativas)

Para profundizar en el aprendizaje:

1. **Agregar Mint/Burn**: Implementar funciones de acuñación y quema
2. **Transfer Hook**: Ejecutar lógica adicional en transferencias
3. **Pausable**: Agregar funcionalidad para pausar el token
4. **Snapshot**: Capturar saldos en momentos específicos
5. **Governance**: Implementar votación en el contrato
6. **Desplegar en testnet**: Usar Sepolia o Amoy testnet

---

## Referencia de Contratos ERC20

**Estándar**: [EIP-20](https://eips.ethereum.org/EIPS/eip-20)

**Funciones requeridas**:
- `totalSupply()`: Supply total de tokens
- `balanceOf(address)`: Balance de una dirección
- `transfer(address, uint256)`: Transferencia simple
- `transferFrom(address, address, uint256)`: Transferencia con aprobación
- `approve(address, uint256)`: Otorgar allowance
- `allowance(address, address)`: Ver allowance

**Eventos requeridos**:
- `Transfer(from, to, value)`: Emitido en transferencias
- `Approval(owner, spender, value)`: Emitido en aprobaciones

---

## Licencia

MIT License - Proyecto educativo

---

## Soporte

Para preguntas sobre el proyecto, revisar:
1. Los comentarios en `TokenSimple.sol`
2. Los tests en `test/TokenSimple.test.js`
3. La [documentación oficial de Hardhat](https://hardhat.org)
4. El estándar [ERC20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/)

---

**Fecha**: 14 de enero de 2026  
**Propósito**: Capacitación en Ethereum y Solidity  
**Nivel**: Principiante a Intermedio
