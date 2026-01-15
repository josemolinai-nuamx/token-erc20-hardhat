/**
 * =============================================================================
 * 04-approve-transferFrom.js - Sistema de Aprobaciones ERC20
 * =============================================================================
 * 
 * Este script demuestra el flujo completo del sistema de aprobaciones:
 *   1. approve()     - El owner autoriza a un spender
 *   2. allowance()   - Verificar la cantidad autorizada
 *   3. transferFrom() - El spender usa su autorización
 * 
 * Este patrón es fundamental para:
 *   - DEXs (exchanges descentralizados)
 *   - Protocolos DeFi
 *   - Cualquier contrato que necesite mover tokens de usuarios
 * 
 * EJECUTAR:
 *   npx hardhat run scripts/04-approve-transferFrom.js --network localhost
 * 
 * =============================================================================
 */

const hre = require("hardhat");

async function main() {
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║        APPROVE & TRANSFERFROM - SISTEMA DE APROBACIONES       ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 1: Configurar cuentas y contrato
  // ─────────────────────────────────────────────────────────────────────────────
  // En este escenario:
  //   - Owner: tiene los tokens y autoriza al spender
  //   - Spender: recibe autorización para gastar tokens del owner
  //   - Recipient: recibe los tokens cuando el spender ejecuta transferFrom
  
  const [owner, spender, recipient] = await hre.ethers.getSigners();
  
  console.log("👥 ROLES EN ESTE EJEMPLO:");
  console.log(`   ├─ 👑 Owner (tiene tokens):     ${owner.address}`);
  console.log(`   ├─ 🔑 Spender (autorizado):     ${spender.address}`);
  console.log(`   └─ 📥 Recipient (destino):      ${recipient.address}\n`);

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

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 2: Verificar estado inicial
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("📊 ESTADO INICIAL");
  console.log("═══════════════════════════════════════════════════════════════\n");

  const ownerBalanceInitial = await token.balanceOf(owner.address);
  const initialAllowance = await token.allowance(owner.address, spender.address);
  
  console.log(`   💰 Balance del Owner: ${hre.ethers.formatUnits(ownerBalanceInitial, decimals)} ${symbol}`);
  console.log(`   🔓 Allowance (Owner → Spender): ${hre.ethers.formatUnits(initialAllowance, decimals)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 3: APPROVE - El owner autoriza al spender
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("🔐 PASO 1: APPROVE - Autorizar al spender");
  console.log("═══════════════════════════════════════════════════════════════\n");

  // Cantidad que el owner autoriza al spender a gastar
  const allowanceAmount = 500n * 10n ** 18n;  // 500 EDU
  
  console.log("   📝 Ejecutando approve()...");
  console.log(`      ├─ Owner autoriza a:  ${spender.address}`);
  console.log(`      └─ Cantidad máxima:   ${hre.ethers.formatUnits(allowanceAmount, decimals)} ${symbol}\n`);

  // approve(spender, amount) - autoriza al spender a gastar hasta 'amount' tokens
  const approveTx = await token.approve(spender.address, allowanceAmount);
  const approveReceipt = await approveTx.wait();
  
  console.log(`   ✅ Aprobación confirmada (bloque ${approveReceipt.blockNumber})\n`);

  // Verificar el allowance actualizado
  const newAllowance = await token.allowance(owner.address, spender.address);
  console.log(`   🔓 Nuevo Allowance: ${hre.ethers.formatUnits(newAllowance, decimals)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 4: Consultar ALLOWANCE
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("🔍 PASO 2: ALLOWANCE - Verificar autorización");
  console.log("═══════════════════════════════════════════════════════════════\n");

  // allowance(owner, spender) - consulta cuánto puede gastar el spender
  const currentAllowance = await token.allowance(owner.address, spender.address);
  
  console.log("   📊 Consultando allowance(owner, spender):");
  console.log(`      └─ El spender puede gastar hasta: ${hre.ethers.formatUnits(currentAllowance, decimals)} ${symbol}`);
  console.log("         de los tokens del owner\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 5: TRANSFERFROM - El spender usa su autorización
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("📤 PASO 3: TRANSFERFROM - Spender transfiere tokens del owner");
  console.log("═══════════════════════════════════════════════════════════════\n");

  // Cantidad que el spender transferirá (debe ser <= allowance)
  const transferAmount = 200n * 10n ** 18n;  // 200 EDU
  
  console.log("   📝 Ejecutando transferFrom()...");
  console.log(`      ├─ Spender ejecuta la transacción`);
  console.log(`      ├─ Tokens salen de:   ${owner.address} (owner)`);
  console.log(`      ├─ Tokens van a:      ${recipient.address} (recipient)`);
  console.log(`      └─ Cantidad:          ${hre.ethers.formatUnits(transferAmount, decimals)} ${symbol}\n`);

  // IMPORTANTE: Usamos .connect(spender) porque el spender ejecuta la transacción
  // transferFrom(from, to, amount) - transfiere tokens DE 'from' HACIA 'to'
  const transferTx = await token
    .connect(spender)  // El spender firma la transacción
    .transferFrom(owner.address, recipient.address, transferAmount);
  
  const transferReceipt = await transferTx.wait();
  console.log(`   ✅ TransferFrom confirmado (bloque ${transferReceipt.blockNumber})\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 6: Verificar estado final
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════════════════");
  console.log("📊 ESTADO FINAL");
  console.log("═══════════════════════════════════════════════════════════════\n");

  const ownerBalanceFinal = await token.balanceOf(owner.address);
  const recipientBalanceFinal = await token.balanceOf(recipient.address);
  const remainingAllowance = await token.allowance(owner.address, spender.address);

  console.log("   💰 Balances:");
  console.log(`      ├─ Owner:     ${hre.ethers.formatUnits(ownerBalanceFinal, decimals)} ${symbol}`);
  console.log(`      └─ Recipient: ${hre.ethers.formatUnits(recipientBalanceFinal, decimals)} ${symbol}\n`);

  console.log("   🔓 Allowance restante:");
  console.log(`      └─ Spender aún puede gastar: ${hre.ethers.formatUnits(remainingAllowance, decimals)} ${symbol}`);
  console.log(`         (500 inicial - 200 usado = 300 restante)\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // RESUMEN
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║                    RESUMEN DEL FLUJO                          ║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log("║  1️⃣  Owner autorizó 500 EDU al Spender (approve)              ║");
  console.log("║  2️⃣  Spender verificó su allowance de 500 EDU                 ║");
  console.log("║  3️⃣  Spender transfirió 200 EDU del Owner al Recipient        ║");
  console.log("║  4️⃣  Allowance se redujo automáticamente a 300 EDU            ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // CONCEPTOS EDUCATIVOS
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("📚 CONCEPTOS IMPORTANTES:");
  console.log("   ┌─────────────────────────────────────────────────────────────┐");
  console.log("   │ • approve() autoriza a OTRO a gastar TUS tokens            │");
  console.log("   │ • allowance() consulta cuánto puede gastar el autorizado   │");
  console.log("   │ • transferFrom() permite al autorizado mover los tokens    │");
  console.log("   │                                                             │");
  console.log("   │ CASOS DE USO COMUNES:                                       │");
  console.log("   │ • Uniswap: autorizas al router a intercambiar tus tokens   │");
  console.log("   │ • Staking: autorizas al contrato de staking                │");
  console.log("   │ • NFT Marketplaces: autorizas al marketplace a vender      │");
  console.log("   │                                                             │");
  console.log("   │ ⚠️  SEGURIDAD: Solo autoriza contratos que confíes.         │");
  console.log("   │    Puedes revocar con approve(spender, 0)                  │");
  console.log("   └─────────────────────────────────────────────────────────────┘\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
