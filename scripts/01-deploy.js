/**
 * =============================================================================
 * 01-deploy.js - Script de Deployment Tradicional
 * =============================================================================
 * 
 * Este script muestra cómo desplegar el contrato TokenSimple usando
 * ethers.getContractFactory() como alternativa al sistema Hardhat Ignition.
 * 
 * EJECUTAR:
 *   npx hardhat run scripts/01-deploy.js --network localhost
 * 
 * PRERREQUISITO:
 *   Tener el nodo Hardhat ejecutándose: npx hardhat node
 * 
 * =============================================================================
 */

const hre = require("hardhat");

async function main() {
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║          DEPLOYMENT DE TOKENSIMPLE (ERC20 EDUCATIVO)          ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 1: Obtener las cuentas disponibles
  // ─────────────────────────────────────────────────────────────────────────────
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("📋 Información de Deployment:");
  console.log("   ├─ Deployer:", deployer.address);
  
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("   └─ Balance ETH:", hre.ethers.formatEther(balance), "ETH\n");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 2: Obtener el ContractFactory
  // ─────────────────────────────────────────────────────────────────────────────
  // ethers.getContractFactory() carga el ABI y bytecode del contrato compilado
  // Esto permite crear instancias nuevas del contrato
  console.log("🔧 Preparando ContractFactory...");
  const TokenSimple = await hre.ethers.getContractFactory("TokenSimple");

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 3: Desplegar el contrato
  // ─────────────────────────────────────────────────────────────────────────────
  // El constructor de TokenSimple recibe el supply inicial
  // Usamos BigInt (1000000n) para números grandes
  const initialSupply = 1000000n;  // 1,000,000 EDU
  
  console.log("🚀 Desplegando TokenSimple...");
  console.log("   └─ Supply inicial:", initialSupply.toLocaleString(), "EDU\n");
  
  const token = await TokenSimple.deploy(initialSupply);

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 4: Esperar confirmación del deployment
  // ─────────────────────────────────────────────────────────────────────────────
  // waitForDeployment() espera a que la transacción se confirme en la blockchain
  await token.waitForDeployment();
  
  // Obtener la dirección del contrato desplegado
  const contractAddress = await token.getAddress();

  // ─────────────────────────────────────────────────────────────────────────────
  // PASO 5: Verificar el deployment
  // ─────────────────────────────────────────────────────────────────────────────
  const name = await token.name();
  const symbol = await token.symbol();
  const decimals = await token.decimals();
  const totalSupply = await token.totalSupply();
  const deployerBalance = await token.balanceOf(deployer.address);

  console.log("✅ ¡Deployment exitoso!\n");
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║                    RESUMEN DEL DEPLOYMENT                     ║");
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log(`║  Dirección del contrato: ${contractAddress}  ║`);
  console.log("╠═══════════════════════════════════════════════════════════════╣");
  console.log(`║  Nombre:      ${name.padEnd(47)}║`);
  console.log(`║  Símbolo:     ${symbol.padEnd(47)}║`);
  console.log(`║  Decimales:   ${String(decimals).padEnd(47)}║`);
  console.log(`║  Supply Total: ${hre.ethers.formatUnits(totalSupply, decimals)} EDU`.padEnd(62) + "║");
  console.log(`║  Balance Owner: ${hre.ethers.formatUnits(deployerBalance, decimals)} EDU`.padEnd(62) + "║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  console.log("💡 Para interactuar con este contrato, usa la dirección:");
  console.log(`   ${contractAddress}\n`);
  
  console.log("📝 Guarda esta dirección para usarla en los siguientes scripts.");

  // Retornar información útil para otros scripts
  return {
    token,
    contractAddress,
    deployer
  };
}

// Ejecutar el script
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error durante el deployment:");
    console.error(error);
    process.exit(1);
  });
