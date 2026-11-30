package com.portfolio.controller;

import com.portfolio.entity.City;
import com.portfolio.entity.Country;
import com.portfolio.entity.State;
import com.portfolio.repository.CityRepository;
import com.portfolio.repository.CountryRepository;
import com.portfolio.repository.StateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/location")
@RequiredArgsConstructor
public class LocationController {
    private final CountryRepository countryRepository;
    private final StateRepository stateRepository;
    private final CityRepository cityRepository;

    @GetMapping("/countries")
    public ResponseEntity<List<Country>> getAllCountries() {
        return ResponseEntity.ok(countryRepository.findAllByOrderByNameAsc());
    }

    @GetMapping("/countries/{countryId}/states")
    public ResponseEntity<List<State>> getStatesByCountry(@PathVariable Long countryId) {
        return ResponseEntity.ok(stateRepository.findByCountryIdOrderByNameAsc(countryId));
    }

    @GetMapping("/states/{stateId}/cities")
    public ResponseEntity<List<City>> getCitiesByState(@PathVariable Long stateId) {
        return ResponseEntity.ok(cityRepository.findByStateIdOrderByNameAsc(stateId));
    }
}