package com.sweetshop.service;

import com.sweetshop.dto.SweetRequest;
import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SweetServiceTest {
    
    @Mock
    private SweetRepository sweetRepository;
    
    @InjectMocks
    private SweetService sweetService;
    
    private SweetRequest sweetRequest;
    private Sweet sweet;
    
    @BeforeEach
    void setUp() {
        sweetRequest = new SweetRequest();
        sweetRequest.setName("Chocolate Bar");
        sweetRequest.setCategory("Chocolate");
        sweetRequest.setPrice(new BigDecimal("5.99"));
        sweetRequest.setQuantity(100);
        
        sweet = new Sweet();
        sweet.setId(1L);
        sweet.setName("Chocolate Bar");
        sweet.setCategory("Chocolate");
        sweet.setPrice(new BigDecimal("5.99"));
        sweet.setQuantity(100);
    }
    
    @Test
    void testGetAllSweets() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll()).thenReturn(sweets);
        
        List<Sweet> result = sweetService.getAllSweets();
        
        assertEquals(1, result.size());
        assertEquals("Chocolate Bar", result.get(0).getName());
        verify(sweetRepository, times(1)).findAll();
    }
    
    @Test
    void testGetSweetById_Success() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sweet));
        
        Optional<Sweet> result = sweetService.getSweetById(1L);
        
        assertTrue(result.isPresent());
        assertEquals("Chocolate Bar", result.get().getName());
    }
    
    @Test
    void testGetSweetById_NotFound() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.empty());
        
        Optional<Sweet> result = sweetService.getSweetById(1L);
        
        assertFalse(result.isPresent());
    }
    
    @Test
    void testCreateSweet() {
        when(sweetRepository.save(any(Sweet.class))).thenReturn(sweet);
        
        Sweet result = sweetService.createSweet(sweetRequest);
        
        assertNotNull(result);
        assertEquals("Chocolate Bar", result.getName());
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testUpdateSweet_Success() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.of(sweet));
        when(sweetRepository.save(any(Sweet.class))).thenReturn(sweet);
        
        Sweet result = sweetService.updateSweet(1L, sweetRequest);
        
        assertNotNull(result);
        verify(sweetRepository, times(1)).save(any(Sweet.class));
    }
    
    @Test
    void testUpdateSweet_NotFound() {
        when(sweetRepository.findById(1L)).thenReturn(Optional.empty());
        
        assertThrows(RuntimeException.class, () -> sweetService.updateSweet(1L, sweetRequest));
        verify(sweetRepository, never()).save(any(Sweet.class));
    }
    
    @Test
    void testDeleteSweet_Success() {
        when(sweetRepository.existsById(1L)).thenReturn(true);
        
        sweetService.deleteSweet(1L);
        
        verify(sweetRepository, times(1)).deleteById(1L);
    }
    
    @Test
    void testDeleteSweet_NotFound() {
        when(sweetRepository.existsById(1L)).thenReturn(false);
        
        assertThrows(RuntimeException.class, () -> sweetService.deleteSweet(1L));
        verify(sweetRepository, never()).deleteById(any());
    }
    
    @Test
    void testSearchSweets_WithName() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll(any(Specification.class))).thenReturn(sweets);
        
        List<Sweet> result = sweetService.searchSweets("Chocolate", null, null, null);
        
        assertEquals(1, result.size());
        verify(sweetRepository, times(1)).findAll(any(Specification.class));
    }
    
    @Test
    void testSearchSweets_WithCategory() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll(any(Specification.class))).thenReturn(sweets);
        
        List<Sweet> result = sweetService.searchSweets(null, "Chocolate", null, null);
        
        assertEquals(1, result.size());
        verify(sweetRepository, times(1)).findAll(any(Specification.class));
    }
    
    @Test
    void testSearchSweets_WithPriceRange() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll(any(Specification.class))).thenReturn(sweets);
        
        List<Sweet> result = sweetService.searchSweets(null, null, new BigDecimal("1.0"), new BigDecimal("10.0"));
        
        assertEquals(1, result.size());
        verify(sweetRepository, times(1)).findAll(any(Specification.class));
    }
    
    @Test
    void testSearchSweets_WithAllParameters() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll(any(Specification.class))).thenReturn(sweets);
        
        List<Sweet> result = sweetService.searchSweets("Chocolate", "Chocolate", new BigDecimal("1.0"), new BigDecimal("10.0"));
        
        assertEquals(1, result.size());
        verify(sweetRepository, times(1)).findAll(any(Specification.class));
    }
    
    @Test
    void testSearchSweets_NoParameters() {
        List<Sweet> sweets = Arrays.asList(sweet);
        when(sweetRepository.findAll(any(Specification.class))).thenReturn(sweets);
        
        List<Sweet> result = sweetService.searchSweets(null, null, null, null);
        
        assertEquals(1, result.size());
        verify(sweetRepository, times(1)).findAll(any(Specification.class));
    }
}
