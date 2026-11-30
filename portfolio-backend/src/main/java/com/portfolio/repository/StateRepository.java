package com.portfolio.repository;

import com.portfolio.entity.State;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StateRepository extends JpaRepository<State, Long> {
    List<State> findByCountryIdOrderByNameAsc(Long countryId);
    java.util.Optional<State> findByNameAndCountryId(String name, Long countryId);
}