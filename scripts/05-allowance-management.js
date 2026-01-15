/**
 * =============================================================================
 * 05-allowance-management.js - Gestión Segura de Allowances
 * =============================================================================
 * 
 * Este script demuestra las funciones de gestión segura de allowances:
 *   - increaseAllowance() - Incrementar autorización de forma segura
 *   - decreaseAllowance() - Decrementar autorización de forma segura
 * 
 * PROBLEMA DE SEGURIDAD CON approve():
 *   Si cambias un allowance de 100 a 50 usando approve(), existe un riesgo
 *   de "race condition" donde el spender podría gastar los 100 originales
 *   Y TAMBIÉN los 50 nuevos si la transacción se procesa en mal momento.
 * 
 * SOLUCIÓN:
 *   increaseAllowance() y decreaseAllowance() modifican el allowance de forma
 *   relativa, evitando este problema de seguridad.
 * 
 * EJECUTAR:
 *   npx hardhat run scripts/05-allowance-management.js --network localhost
 * 
 * =============================================================================
 */

const hre = require("hardhat");

async function main() {
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║     GESTIÓN DE ALLOWANCES - increaseAllowance/decrease        ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 1: Configuración inicial
  // ─────────────────────────────────────────────────────────────────────────────
  const [owner, spender] = await hre.ethers.getSigners();
  
  console.log("👥 Participantes:");
  console.log(`   ├─ Owner:   ${owner.address}`);
  console.log(`   └─ Spender: ${spender.address}\n`);

  // Obtener contrato
  let token;
  try {
    const fs = require("fs");
    const deployedAddresses = JSON.parse(
      fs.readFileSync("./ignition/deployments/chain-31337/deployed_addresses.json", "utf8")
    );
    const contractAddress = deployedAddresses["TokenSimpleModule#TokenSimple"];
    token = await hre.ethers.getContractAt("TokenSimple", contractAddress);
    console.log(`📍 Usando contrato: ${contractAddress}\n`);
  } catch {
    console.log("⚠️  Desplegando nuevo contrato...\n");
    const TokenSimple = await hre.ethers.getContractFactory("TokenSimple");
    token = await TokenSimple.deploy(1000000n);
    await token.waitForDeployment();
    console.log(`   └─ Contrato en: ${await token.getAddress()}\n`);
  }

  const decimals = await token.decimals();
  const symbol = await token.symbol();

  // Helper function para formatear cantidades
  const formatAmount = (amount) => hre.ethers.formatUnits(amount, decimals);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 2: Establecer allowance inicial con approve()
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("🔐 CONFIGURACIÓN INICIAL");
  console.log("═══════════════════════════════════════════════════════════════\n");

  // Primero establecemos un allowance base
  const initialAllowance = 200n * 10n ** 18n;  // 200 EDU
  
  console.log(`   📝 Estableciendo allowance inicial: ${formatAmount(initialAllowance)} ${symbol}`);
  await (await token.approve(spender.address, initialAllowance)).wait();
  
  let currentAllowance = await token.allowance(owner.address, spender.address);
  console.log(`   ✅ Allowance actual: ${formatAmount(currentAllowance)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 3: INCREASEALLOWANCE - Incrementar autorización
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("📈 INCREASE ALLOWANCE - Incrementar autorización");
  console.log("═══════════════════════════════════════════════════════════════\n");

  const increaseAmount = 100n * 10n ** 18n;  // +100 EDU
  
  console.log("   📊 Estado antes de increaseAllowance:");
  console.log(`      └─ Allowance actual: ${formatAmount(currentAllowance)} ${symbol}\n`);

  console.log(`   📝 Ejecutando increaseAllowance(spender, ${formatAmount(increaseAmount)})...`);
  
  // increaseAllowance suma 'addedValue' al allowance existente
  const increaseTx = await token.increaseAllowance(spender.address, increaseAmount);
  await increaseTx.wait();
  
  const afterIncrease = await token.allowance(owner.address, spender.address);
  
  console.log(`   ✅ Incremento aplicado!\n`);
  console.log("   📊 Cálculo:");
  console.log(`      ├─ Anterior:    ${formatAmount(currentAllowance)} ${symbol}`);
  console.log(`      ├─ + Agregado:  ${formatAmount(increaseAmount)} ${symbol}`);
  console.log(`      └─ = Nuevo:     ${formatAmount(afterIncrease)} ${symbol}\n`);

  currentAllowance = afterIncrease;

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 4: DECREASEALLOWANCE - Decrementar autorización
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("📉 DECREASE ALLOWANCE - Decrementar autorización");
  console.log("═══════════════════════════════════════════════════════════════\n");

  const decreaseAmount = 50n * 10n ** 18n;  // -50 EDU
  
  console.log("   📊 Estado antes de decreaseAllowance:");
  console.log(`      └─ Allowance actual: ${formatAmount(currentAllowance)} ${symbol}\n`);

  console.log(`   📝 Ejecutando decreaseAllowance(spender, ${formatAmount(decreaseAmount)})...`);
  
  // decreaseAllowance resta 'subtractedValue' del allowance existente
  const decreaseTx = await token.decreaseAllowance(spender.address, decreaseAmount);
  await decreaseTx.wait();
  
  const afterDecrease = await token.allowance(owner.address, spender.address);
  
  console.log(`   ✅ Decremento aplicado!\n`);
  console.log("   📊 Cálculo:");
  console.log(`      ├─ Anterior:    ${formatAmount(currentAllowance)} ${symbol}`);
  console.log(`      ├─ - Restado:   ${formatAmount(decreaseAmount)} ${symbol}`);
  console.log(`      └─ = Nuevo:     ${formatAmount(afterDecrease)} ${symbol}\n`);

  currentAllowance = afterDecrease;

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 5: Múltiples operaciones
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("🔄 OPERACIONES CONSECUTIVAS");
  console.log("═══════════════════════════════════════════════════════════════\n");

  console.log("   Ejecutando varias operaciones seguidas:\n");

  // Incremento 1
  const add1 = 75n * 10n ** 18n;
  await (await token.increaseAllowance(spender.address, add1)).wait();
  let newAllowance = await token.allowance(owner.address, spender.address);
  console.log(`   📈 +${formatAmount(add1)} ${symbol} → Allowance: ${formatAmount(newAllowance)} ${symbol}`);

  // Incremento 2
  const add2 = 25n * 10n ** 18n;
  await (await token.increaseAllowance(spender.address, add2)).wait();
  newAllowance = await token.allowance(owner.address, spender.address);
  console.log(`   📈 +${formatAmount(add2)} ${symbol} → Allowance: ${formatAmount(newAllowance)} ${symbol}`);

  // Decremento
  const sub1 = 100n * 10n ** 18n;
  await (await token.decreaseAllowance(spender.address, sub1)).wait();
  newAllowance = await token.allowance(owner.address, spender.address);
  console.log(`   📉 -${formatAmount(sub1)} ${symbol} → Allowance: ${formatAmount(newAllowance)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 6: Demostrar REVOCACIÓN completa
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("🚫 REVOCAR ALLOWANCE - Quitar toda autorización");
  console.log("═══════════════════════════════════════════════════════════════\n");

  const currentForRevoke = await token.allowance(owner.address, spender.address);
  console.log(`   📊 Allowance actual: ${formatAmount(currentForRevoke)} ${symbol}`);
  console.log("   📝 Revocando con approve(spender, 0)...\n");

  // Para revocar completamente, usamos approve con 0
  await (await token.approve(spender.address, 0n)).wait();
  
  const afterRevoke = await token.allowance(owner.address, spender.address);
  console.log(`   ✅ Allowance revocado: ${formatAmount(afterRevoke)} ${symbol}`);
  console.log("   └─ El spender ya NO puede gastar tokens del owner\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // RESUMEN FINAL
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║                    RESUMEN DE OPERACIONES                     ║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log("║  1️⃣  approve(200)           → Allowance = 200 EDU             ║");
  console.log("║  2️⃣  increaseAllowance(100) → Allowance = 300 EDU             ║");
  console.log("║  3️⃣  decreaseAllowance(50)  → Allowance = 250 EDU             ║");
  console.log("║  4️⃣  increaseAllowance(75)  → Allowance = 325 EDU             ║");
  console.log("║  5️⃣  increaseAllowance(25)  → Allowance = 350 EDU             ║");
  console.log("║  6️⃣  decreaseAllowance(100) → Allowance = 250 EDU             ║");
  console.log("║  7️⃣  approve(0) [REVOKE]    → Allowance = 0 EDU               ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // CONCEPTOS EDUCATIVOS
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("📚 CONCEPTOS IMPORTANTES:\n");
  
  console.log("   ⚠️  PROBLEMA DE SEGURIDAD CON approve():");
  console.log("   ┌─────────────────────────────────────────────────────────────┐");
  console.log("   │ Si tienes allowance de 100 y quieres cambiarlo a 50:        │");
  console.log("   │                                                             │");
  console.log("   │ ❌ PELIGROSO: approve(50) directamente                      │");
  console.log("   │    → El spender podría gastar 100 (antiguo) + 50 (nuevo)    │");
  console.log("   │       si su TX se procesa entre medias.                     │");
  console.log("   │                                                             │");
  console.log("   │ ✅ SEGURO: decreaseAllowance(50)                            │");
  console.log("   │    → Resta 50 del actual, sin importar el timing.           │");
  console.log("   └─────────────────────────────────────────────────────────────┘\n");

  console.log("   💡 MEJORES PRÁCTICAS:");
  console.log("   ┌─────────────────────────────────────────────────────────────┐");
  console.log("   │ • Usa increaseAllowance() para agregar más autorización     │");
  console.log("   │ • Usa decreaseAllowance() para reducir autorización         │");
  console.log("   │ • Usa approve(0) solo para revocar completamente            │");
  console.log("   │ • Revisa tus allowances periódicamente en apps como         │");
  console.log("   │   revoke.cash o etherscan.io                                │");
  console.log("   └─────────────────────────────────────────────────────────────┘\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
