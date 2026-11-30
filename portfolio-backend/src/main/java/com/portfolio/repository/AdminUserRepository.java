package com.portfolio.repository;

import com.portfolio.entity.AdminUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminUserRepository extends JpaRepository<AdminUser, Long> {
    Optional<AdminUser> findByEmailAndIsActiveTrue(String email);
    Optional<AdminUser> findByMobileNoAndIsActiveTrue(String mobileNo);
    boolean existsByEmail(String email);
    boolean existsByMobileNo(String mobileNo);
    boolean existsByEmailAndIdNot(String email, Long id);
    boolean existsByMobileNoAndIdNot(String mobileNo, Long id);
}
