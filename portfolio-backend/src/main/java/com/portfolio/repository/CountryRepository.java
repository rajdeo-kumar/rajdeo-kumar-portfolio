package com.portfolio.repository;

import com.portfolio.entity.Country;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CountryRepository extends JpaRepository<Country, Long> {
    boolean existsByCode(String code);
    List<Country> findAllByOrderByNameAsc();
    java.util.Optional<Country> findByCode(String code);
}