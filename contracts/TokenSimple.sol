// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TokenSimple
 * @dev Implementación simplificada de ERC20 para capacitación
 * 
 * Este contrato implementa un token ERC20 completo con funcionalidad
 * de transferencia, aprobación y allowance.
 * 
 * Diferencias respecto a ERC20 estándar:
 * - Sin safe math (Solidity 0.8+ incluye overflow checks)
 * - Sin mint/burn (uso en capacitación es limitado)
 * - Interfaz simplificada pero funcional
 */

interface IERC20 {
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}

contract TokenSimple is IERC20 {
    // Metadata del token
    string public constant name = "Educativo Token";
    string public constant symbol = "EDU";
    uint8 public constant decimals = 18;
    uint256 public override totalSupply;
    
    // Balances y aprobaciones
    mapping(address => uint256) public override balanceOf;
    mapping(address => mapping(address => uint256)) public override allowance;
    
    /**
     * @dev Constructor - inicializa supply
     * @param initialSupply Cantidad inicial de tokens (sin decimales)
     */
    constructor(uint256 initialSupply) {
        totalSupply = initialSupply * 10 ** uint256(decimals);
        balanceOf[msg.sender] = totalSupply;
        emit Transfer(address(0), msg.sender, totalSupply);
    }
    
    /**
     * @dev Transfiere tokens a una dirección
     * @param recipient Receptor
     * @param amount Cantidad
     * @return success Siempre true si no revierte
     */
    function transfer(address recipient, uint256 amount) 
        public override returns (bool) 
    {
        require(recipient != address(0), "EDU: transfer to zero address");
        require(balanceOf[msg.sender] >= amount, "EDU: insufficient balance");
        
        balanceOf[msg.sender] -= amount;
        balanceOf[recipient] += amount;
        
        emit Transfer(msg.sender, recipient, amount);
        return true;
    }
    
    /**
     * @dev Aprueba a un spender para gastar tokens
     * @param spender Dirección permitida
     * @param amount Cantidad permitida
     * @return success Siempre true si no revierte
     */
    function approve(address spender, uint256 amount) 
        public override returns (bool) 
    {
        require(spender != address(0), "EDU: approve to zero address");
        
        allowance[msg.sender][spender] = amount;
        emit Approval(msg.sender, spender, amount);
        return true;
    }
    
    /**
     * @dev Transfiere tokens en nombre de otro
     * @param sender Origen (debe haber aprobado al msg.sender)
     * @param recipient Destino
     * @param amount Cantidad
     * @return success Siempre true si no revierte
     */
    function transferFrom(address sender, address recipient, uint256 amount) 
        public override returns (bool) 
    {
        require(sender != address(0), "EDU: transfer from zero address");
        require(recipient != address(0), "EDU: transfer to zero address");
        require(balanceOf[sender] >= amount, "EDU: insufficient balance");
        require(allowance[sender][msg.sender] >= amount, "EDU: insufficient allowance");
        
        balanceOf[sender] -= amount;
        balanceOf[recipient] += amount;
        allowance[sender][msg.sender] -= amount;
        
        emit Transfer(sender, recipient, amount);
        return true;
    }
    
    /**
     * @dev Incrementa el allowance
     * @param spender Dirección del gastador
     * @param addedValue Cantidad a agregar
     * @return success Siempre true si no revierte
     */
    function increaseAllowance(address spender, uint256 addedValue) 
        public returns (bool) 
    {
        require(spender != address(0), "EDU: approve to zero address");
        
        allowance[msg.sender][spender] += addedValue;
        emit Approval(msg.sender, spender, allowance[msg.sender][spender]);
        return true;
    }
    
    /**
     * @dev Decrementa el allowance
     * @param spender Dirección del gastador
     * @param subtractedValue Cantidad a restar
     * @return success Siempre true si no revierte
     */
    function decreaseAllowance(address spender, uint256 subtractedValue) 
        public returns (bool) 
    {
        require(spender != address(0), "EDU: approve to zero address");
        require(allowance[msg.sender][spender] >= subtractedValue, "EDU: decreased allowance below zero");
        
        allowance[msg.sender][spender] -= subtractedValue;
        emit Approval(msg.sender, spender, allowance[msg.sender][spender]);
        return true;
    }
}
