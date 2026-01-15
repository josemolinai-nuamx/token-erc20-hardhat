const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

/**
 * Módulo de Ignition para desplegar TokenSimple
 * 
 * Hardhat Ignition es la herramienta de deployment moderna de Hardhat.
 * Proporciona un sistema de módulos declarativo para manejar deployments.
 * 
 * Para desplegar:
 * npx hardhat ignition deploy ./ignition/modules/TokenSimple.js
 */

module.exports = buildModule("TokenSimpleModule", (m) => {
  // Parámetros del deployment
  const initialSupply = 1000000n; // 1,000,000 EDU

  // Desplegar el contrato TokenSimple
  const tokenSimple = m.contract("TokenSimple", [initialSupply]);

  return { tokenSimple };
});
