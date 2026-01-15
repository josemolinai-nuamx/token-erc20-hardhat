/**
 * =============================================================================
 * 03-transfer.js - Transferencia Directa de Tokens
 * =============================================================================
 * 
 * Este script demuestra cómo usar la función transfer() para enviar tokens
 * directamente de una cuenta a otra.
 * 
 * EJECUTAR:
 *   npx hardhat run scripts/03-transfer.js --network localhost
 * 
 * PRERREQUISITOS:
 *   1. Tener el nodo Hardhat ejecutándose: npx hardhat node
 *   2. Haber desplegado el contrato previamente
 * 
 * =============================================================================
 */

const hre = require("hardhat");

async function main() {
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║              TRANSFER - TRANSFERENCIA DE TOKENS               ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 1: Obtener las cuentas de prueba
  // ─────────────────────────────────────────────────────────────────────────────
  // Hardhat provee 20 cuentas de prueba con 10,000 ETH cada una
  const [owner, recipient, otherAccount] = await hre.ethers.getSigners();
  
  console.log("👥 Cuentas disponibles:");
  console.log(`   ├─ Owner (sender):   ${owner.address}`);
  console.log(`   ├─ Recipient:        ${recipient.address}`);
  console.log(`   └─ Other Account:    ${otherAccount.address}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 2: Obtener instancia del contrato
  // ─────────────────────────────────────────────────────────────────────────────
  let token;
  let contractAddress;
  
  try {
    const fs = require("fs");
    const deployedAddresses = JSON.parse(
      fs.readFileSync("./ignition/deployments/chain-31337/deployed_addresses.json", "utf8")
    );
    contractAddress = deployedAddresses["TokenSimpleModule#TokenSimple"];
    token = await hre.ethers.getContractAt("TokenSimple", contractAddress);
    console.log(`📍 Usando contrato existente: ${contractAddress}\n`);
  } catch {
    console.log("⚠️  Desplegando nuevo contrato para demostración...\n");
    const TokenSimple = await hre.ethers.getContractFactory("TokenSimple");
    token = await TokenSimple.deploy(1000000n);
    await token.waitForDeployment();
    contractAddress = await token.getAddress();
    console.log(`   └─ Contrato desplegado en: ${contractAddress}\n`);
  }

  const decimals = await token.decimals();
  const symbol = await token.symbol();

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 3: Consultar balances ANTES de la transferencia
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("💰 BALANCES ANTES DE TRANSFERIR:");
  
  const ownerBalanceBefore = await token.balanceOf(owner.address);
  const recipientBalanceBefore = await token.balanceOf(recipient.address);
  
  console.log(`   ├─ Owner:     ${hre.ethers.formatUnits(ownerBalanceBefore, decimals)} ${symbol}`);
  console.log(`   └─ Recipient: ${hre.ethers.formatUnits(recipientBalanceBefore, decimals)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 4: Preparar y ejecutar la transferencia
  // ─────────────────────────────────────────────────────────────────────────────
  
  // Definir cantidad a transferir (100 EDU)
  // IMPORTANTE: Multiplicamos por 10^18 porque los tokens tienen 18 decimales
  const amount = 100n * 10n ** 18n;  // 100 EDU en unidades mínimas
  
  console.log("📤 EJECUTANDO TRANSFERENCIA:");
  console.log(`   ├─ De:       ${owner.address}`);
  console.log(`   ├─ Para:     ${recipient.address}`);
  console.log(`   └─ Cantidad: ${hre.ethers.formatUnits(amount, decimals)} ${symbol}\n`);

  // Ejecutar la transferencia
  // transfer(to, amount) - transfiere tokens del msg.sender al destinatario
  console.log("⏳ Enviando transacción...");
  const tx = await token.transfer(recipient.address, amount);
  
  // Esperar confirmación de la transacción
  console.log(`   └─ TX Hash: ${tx.hash}`);
  const receipt = await tx.wait();
  console.log(`   └─ Confirmada en bloque: ${receipt.blockNumber}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 5: Verificar balances DESPUÉS de la transferencia
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("💰 BALANCES DESPUÉS DE TRANSFERIR:");
  
  const ownerBalanceAfter = await token.balanceOf(owner.address);
  const recipientBalanceAfter = await token.balanceOf(recipient.address);
  
  console.log(`   ├─ Owner:     ${hre.ethers.formatUnits(ownerBalanceAfter, decimals)} ${symbol}`);
  console.log(`   └─ Recipient: ${hre.ethers.formatUnits(recipientBalanceAfter, decimals)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 6: Mostrar el cambio
  // ─────────────────────────────────────────────────────────────────────────────
  const ownerDiff = ownerBalanceBefore - ownerBalanceAfter;
  const recipientDiff = recipientBalanceAfter - recipientBalanceBefore;
  
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║                  RESUMEN DE LA TRANSFERENCIA                  ║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log(`║  Owner perdió:      -${hre.ethers.formatUnits(ownerDiff, decimals)} ${symbol}`.padEnd(62) + "║");
  console.log(`║  Recipient ganó:    +${hre.ethers.formatUnits(recipientDiff, decimals)} ${symbol}`.padEnd(62) + "║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log("║  ✅ Transferencia completada exitosamente                     ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // DEMOSTRACIÓN: Transferencia desde otra cuenta
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("📚 DEMOSTRACIÓN ADICIONAL: Recipient transfiere a OtherAccount\n");
  
  // Para enviar desde otra cuenta, usamos .connect()
  // Esto cambia el msg.sender de la transacción
  const smallerAmount = 25n * 10n ** 18n;  // 25 EDU
  
  console.log(`   📤 Recipient → OtherAccount: ${hre.ethers.formatUnits(smallerAmount, decimals)} ${symbol}`);
  
  // .connect(signer) permite ejecutar funciones como otro usuario
  const tx2 = await token.connect(recipient).transfer(otherAccount.address, smallerAmount);
  await tx2.wait();
  
  const finalRecipientBalance = await token.balanceOf(recipient.address);
  const finalOtherBalance = await token.balanceOf(otherAccount.address);
  
  console.log(`   ├─ Recipient ahora tiene: ${hre.ethers.formatUnits(finalRecipientBalance, decimals)} ${symbol}`);
  console.log(`   └─ OtherAccount tiene:    ${hre.ethers.formatUnits(finalOtherBalance, decimals)} ${symbol}\n`);

  // ─────────────────────────────────────────────────────────────────────────────
  // CONCEPTOS EDUCATIVOS
  // ─────────────────────────────────────────────────────────────────────────────
  console.log("📚 CONCEPTOS IMPORTANTES:");
  console.log("   ┌─────────────────────────────────────────────────────────────┐");
  console.log("   │ • transfer(to, amount) envía tokens directamente           │");
  console.log("   │ • El remitente es siempre msg.sender (quien firma la tx)   │");
  console.log("   │ • Se usa .connect(signer) para cambiar el msg.sender       │");
  console.log("   │ • Las cantidades SIEMPRE se expresan en unidades mínimas   │");
  console.log("   │   (multiplicar por 10^18 para tokens con 18 decimales)     │");
  console.log("   │ • tx.wait() espera la confirmación en la blockchain        │");
  console.log("   └─────────────────────────────────────────────────────────────┘\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
