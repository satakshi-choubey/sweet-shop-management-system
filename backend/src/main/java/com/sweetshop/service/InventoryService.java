package com.sweetshop.service;

import com.sweetshop.dto.RestockRequest;
import com.sweetshop.model.Sweet;
import com.sweetshop.repository.SweetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class InventoryService {
    
    @Autowired
    private SweetRepository sweetRepository;
    
    public Sweet purchaseSweet(Long id) {
        Sweet sweet = sweetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        
        if (sweet.getQuantity() <= 0) {
            throw new RuntimeException("Sweet is out of stock");
        }
        
        sweet.setQuantity(sweet.getQuantity() - 1);
        return sweetRepository.save(sweet);
    }
    
    public Sweet restockSweet(Long id, RestockRequest request) {
        Sweet sweet = sweetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sweet not found with id: " + id));
        
        sweet.setQuantity(sweet.getQuantity() + request.getQuantity());
        return sweetRepository.save(sweet);
    }
}



