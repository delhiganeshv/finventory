package com.finventory;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "synthetic_probe")
public class SyntheticProbe {

    @Id
    private Integer id;

    private String label;
}
