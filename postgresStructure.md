# Bảng thông tin khách hàng (giáo viên, phụ huynh)

```sql
CREATE TABLE clients (
    id serial PRIMARY KEY,
    name varchar(100) NOT NULL,
    email varchar(150) NOT NULL
    constraint valid_email CHECK (email ILIKE '%@%'),
    address varchar(255),
    facebook varchar(255),
    role varchar(255),
    phone varchar(11)
);

-- Test thêm một vài dữ liệu
insert into clients(name,address,email,facebook,role,phone)
values
('Nghĩa bia','Hồ Chí Minh,q4','nghiadiashit@gmail.com','nghiadiabia','Phụ huynh','0999888123'),
('Trang bọt','Hồ Chí Minh,q4','trangbotbeo@gmail.com','coTrangTrang','Giáo viên','0999888222');
```

# Bảng thông tin khoá học

```sql
create table courses (
    id serial primary key,
    name varchar(255) not null,
    createAt date default now(),
    type varchar(100) not null default 'shortCourse',
    check (type in('longCourse','shortCourse')),
    price int not null default 50000,
    salePrice int default 0
);
```

# Bảng học viên tham gia

```sql
create table courseMembers (
    jointAt date default now(),
    status varchar(50) not null default 'joined',
    check (status in ('joined','paid')),
    course_name varchar(255) not null,
    client_email varchar(150) not null,
    primary key(course_name,client_email)
);
```

## Xóa toàn bộ đata trong bảng

```sql
delete from clients;
```
