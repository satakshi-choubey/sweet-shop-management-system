package com.sweetshop.service;

import com.sweetshop.dto.RestockRequest;
import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {
    
    @Mock
    private SweetRepository sweetRepository;
    
    @InjectMocks
    private InventoryService inventoryService;
    
    private Sweet sweet;
    private RestockRequest restockRequest;
    
    @BeforeEach
    void setUp() {
        sweet = new Sweet();
        sweet.setId(1L);
        sweet.setName("Chocolate Bar");
        sweet.setCategory("Chocolate");
        sweet.setPrice(new BigDecimal("5.99"));
        sweet.setQuantity(100);
        
        restockRequest = new RestockRequest();
        restockRequest.setQuantity(50);
    }
    
    @Test
    void testPurchaseSweet_Success() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sweet));
        when(sweetRepository.save(any(Sweet.class))).thenAnswer(invocation -> invocation.getArgument(0));
        
        Sweet result = inventoryService.purchaseSweet(1L);
        
        assertEquals(99, result.getQuantity());
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testPurchaseSweet_OutOfStock() {
        sweet.setQuantity(0);
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sweet));
        
        assertThrows(RuntimeException.class, () -> inventoryService.purchaseSweet(1L));
        verify(sweetRepository, never()).save(any(Sweet.class));
    }
    
    @Test
    void testPurchaseSweet_NotFound() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.empty());
        
        assertThrows(RuntimeException.class, () -> inventoryService.purchaseSweet(1L));
        verify(sweetRepository, never()).save(any(Sweet.class));
    }
    
    @Test
    void testRestockSweet_Success() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sweet));
        when(sweetRepository.save(any(Sweet.class))).thenAnswer(invocation -> invocation.getArgument(0));
        
        Sweet result = inventoryService.restockSweet(1L, restockRequest);
        
        assertEquals(150, result.getQuantity());
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testRestockSweet_NotFound() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.empty());
        
        assertThrows(RuntimeException.class, () -> inventoryService.restockSweet(1L, restockRequest));
        verify(sweetRepository, never()).save(any(Sweet.class));
    }
}



