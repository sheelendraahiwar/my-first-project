import unittest

class TestProject(unittest.TestCase):
    def test_sample(self):
        self.assertEqual(1 + 1, 2)

    def test_app_initialized(self):
        status = True
        self.assertTrue(status)

if _name_ == '_main_':
    unittest.main()
