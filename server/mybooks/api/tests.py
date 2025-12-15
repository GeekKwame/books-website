from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from .models import Book


class BookAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.list_url = reverse('get_books')
        self.create_url = reverse('create_book')

    def test_get_books_returns_empty_list_initially(self):
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json(), [])

    def test_get_books_returns_existing_books(self):
        Book.objects.create(title='Book A', release_year=2000)
        Book.objects.create(title='Book B', release_year=2020)
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        payload = response.json()
        self.assertEqual(len(payload), 2)
        titles = {b['title'] for b in payload}
        years = {b['release_year'] for b in payload}
        self.assertSetEqual(titles, {'Book A', 'Book B'})
        self.assertSetEqual(years, {2000, 2020})

    def test_create_book_with_valid_payload_creates_and_returns_201(self):
        payload = {"title": "New Book", "release_year": 1999}
        response = self.client.post(self.create_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.json()['title'], 'New Book')
        self.assertEqual(response.json()['release_year'], 1999)
        self.assertEqual(Book.objects.count(), 1)

    def test_create_book_missing_required_field_returns_400(self):
        payload = {"release_year": 2010}
        response = self.client.post(self.create_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        body = response.json()
        self.assertIn('title', body)

    def test_create_book_invalid_release_year_type_returns_400(self):
        payload = {"title": "Bad Year", "release_year": "not-a-number"}
        response = self.client.post(self.create_url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('release_year', response.json())

    def test_create_book_extra_fields_are_ignored_or_error(self):
        payload = {"title": "Has Extra", "release_year": 2012, "extra": "field"}
        response = self.client.post(self.create_url, payload, format='json')
        # Depending on DRF settings, unknown fields cause 400 by default
        # Assert either created successfully without extra field, or 400 for unknown field
        self.assertIn(response.status_code, (status.HTTP_201_CREATED, status.HTTP_400_BAD_REQUEST))
        if response.status_code == status.HTTP_201_CREATED:
            self.assertNotIn('extra', response.json())

    def test_get_books_after_creation_reflects_new_item(self):
        Book.objects.create(title='Pre-existing', release_year=1980)
        self.client.post(self.create_url, {"title": "Created", "release_year": 2024}, format='json')
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        titles = [b['title'] for b in response.json()]
        self.assertIn('Pre-existing', titles)
        self.assertIn('Created', titles)
